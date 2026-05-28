const Property = require("../models/Property");
const District = require("../models/District");
const RoomType = require("../models/RoomType");

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODEL = "llama-3.3-70b-versatile";

const SEARCH_HINT_REPLY =
  "Mình có thể giúp bạn tìm phòng theo khu vực, loại phòng hoặc mức giá. Bạn muốn tìm ở đâu và tầm giá khoảng bao nhiêu?";

const isGreetingOrIntro = (message) => {
  const msg = message.toLowerCase().trim();

  const greetingPatterns = [
    /^(xin chào|chào|hello|hi|alo|ê|hey)\b/,
    /\bmình là\b/,
    /\btôi là\b/,
    /\bem là\b/,
    /\btên mình là\b/,
    /\btên tôi là\b/,
    /\btên em là\b/,
    /\bgiới thiệu\b/,
  ];

  const searchSignals = [
    "tìm",
    "thuê",
    "phòng",
    "căn hộ",
    "chung cư",
    "studio",
    "1k1n",
    "quận",
    "khu vực",
    "giá",
    "triệu",
    "ngân sách",
    "ở đâu",
  ];

  const hasGreeting = greetingPatterns.some((pattern) => pattern.test(msg));
  const hasSearchSignal = searchSignals.some((keyword) => msg.includes(keyword));

  return hasGreeting && !hasSearchSignal;
};

const hasRoomSearchSignal = (message) => {
  const msg = message.toLowerCase();
  const signals = [
    "tìm phòng", "thuê phòng", "cần phòng", "muốn thuê", "xem phòng",
    "phòng trọ", "căn hộ", "chung cư", "studio", "1k1n",
    "phòng", "thuê", "cho thuê", "mua nhà", "bán nhà",
    "quận", "khu vực", "triệu", "ngân sách", "giá",
  ];
  return signals.some((keyword) => msg.includes(keyword));
};

const hasEnoughSearchIntent = (message, intent) => {
  if (intent?.district || intent?.roomType || intent?.minPrice || intent?.maxPrice) {
    return true;
  }

  const msg = message.toLowerCase();
  return ["tìm phòng", "thuê phòng", "cần phòng", "muốn thuê", "xem phòng"].some((keyword) =>
    msg.includes(keyword)
  );
};

const parseIntentLocal = (message, districts, roomTypes) => {
  const msg = message.toLowerCase();
  const intent = { district: null, roomType: null, minPrice: null, maxPrice: null, reply: "" };

  for (const d of districts) {
    if (msg.includes(d.name.toLowerCase())) {
      intent.district = d.name;
      break;
    }
  }

  for (const r of roomTypes) {
    if (msg.includes(r.name.toLowerCase())) {
      intent.roomType = r.name;
      break;
    }
  }

  const rangeMatch = msg.match(/từ\s+([\d.,]+)\s*(?:đến|tới|-)\s*([\d.,]+)\s*triệu/);
  const aboutMatch = msg.match(/(?:khoảng|tầm|around)\s+([\d.,]+)\s*triệu/);
  const maxMatch = msg.match(/(?:giá|dưới|max|tối đa)\s*([\d.,]+)\s*triệu/);
  const minMatch = msg.match(/(?:trên|từ|tối thiểu|min)\s*([\d.,]+)\s*triệu/);

  if (rangeMatch) {
    intent.minPrice = parseFloat(rangeMatch[1].replace(",", ".")) * 1000000;
    intent.maxPrice = parseFloat(rangeMatch[2].replace(",", ".")) * 1000000;
  } else if (aboutMatch) {
    const val = parseFloat(aboutMatch[1].replace(",", ".")) * 1000000;
    intent.minPrice = val - 1000000;
    intent.maxPrice = val + 1000000;
  } else if (maxMatch) {
    intent.maxPrice = parseFloat(maxMatch[1].replace(",", ".")) * 1000000;
  } else if (minMatch && !rangeMatch) {
    intent.minPrice = parseFloat(minMatch[1].replace(",", ".")) * 1000000;
  }

  const parts = [];
  if (intent.district) parts.push(`khu vực ${intent.district}`);
  if (intent.roomType) parts.push(`loại ${intent.roomType}`);
  if (intent.minPrice && intent.maxPrice) {
    parts.push(`giá từ ${intent.minPrice / 1000000} đến ${intent.maxPrice / 1000000} triệu`);
  } else if (intent.maxPrice) {
    parts.push(`giá dưới ${intent.maxPrice / 1000000} triệu`);
  } else if (intent.minPrice) {
    parts.push(`giá từ ${intent.minPrice / 1000000} triệu`);
  }

  intent.reply =
    parts.length > 0
      ? `Mình đang tìm phòng ${parts.join(", ")} cho bạn nhé!`
      : SEARCH_HINT_REPLY;

  return intent;
};

const callGroqAPI = async (message, districts, roomTypes) => {
  const districtNames = districts.map((d) => d.name).join(", ");
  const roomTypeNames = roomTypes.map((r) => r.name).join(", ");

  const systemPrompt = `Bạn là trợ lý tìm phòng cho thuê tại Hà Nội của website HN LAND.
Danh sách quận có sẵn: [${districtNames}]
Danh sách loại phòng có sẵn: [${roomTypeNames}]

Phân tích yêu cầu của người dùng và trả về JSON duy nhất:
{
  "district": "tên quận chính xác từ danh sách hoặc null",
  "roomType": "loại phòng chính xác từ danh sách hoặc null",
  "minPrice": number hoặc null,
  "maxPrice": number hoặc null,
  "reply": "câu trả lời ngắn gọn bằng tiếng Việt"
}

Quy tắc:
- Nếu người dùng chỉ chào hỏi, giới thiệu tên hoặc chưa nói rõ nhu cầu thuê phòng thì reply phải hỏi lại họ cần tìm gì; các field filter để null
- Nếu người dùng nói "giá 4 triệu" hoặc "tầm 4 triệu" thì ưu tiên hiểu là maxPrice = 4000000
- Nếu nói "từ 3 đến 5 triệu" thì minPrice = 3000000, maxPrice = 5000000
- Nếu nói "khoảng 4 triệu" thì minPrice = 3000000, maxPrice = 5000000
- Chỉ trả JSON thuần, không markdown, không backtick`;

  const res = await fetch(GROQ_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: message },
      ],
      temperature: 0.3,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Groq API error: ${res.status} - ${errText}`);
  }

  const data = await res.json();
  const content = data.choices?.[0]?.message?.content || "";

  try {
    return JSON.parse(content);
  } catch {
    const match = content.match(/\{[\s\S]*\}/);
    if (match) return JSON.parse(match[0]);
    return { reply: content, district: null, roomType: null, minPrice: null, maxPrice: null };
  }
};

const callGroqGeneral = async (message) => {
  const systemPrompt = `Bạn là trợ lý AI đa năng của website HN LAND.
Hãy trả lời TẤT CẢ câu hỏi của người dùng một cách trực tiếp, thân thiện, bằng tiếng Việt.
Quy tắc:
- Trả lời ngắn gọn, tối đa 2-3 câu
- KHÔNG được từ chối trả lời, KHÔNG nói "tôi không thể"
- Với câu hỏi thời tiết, tin tức: đưa ra thông tin chung hoặc gợi ý hữu ích
- Với câu hỏi kiến thức: trả lời thẳng vào vấn đề
- Cuối câu trả lời KHÔNG cần nhắc về phòng trọ trừ khi người dùng hỏi
- Trả lời thuần text, không markdown, không backtick`;

  const res = await fetch(GROQ_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: message },
      ],
      temperature: 0.7,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Groq API error: ${res.status} - ${errText}`);
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content || "Xin lỗi, mình chưa hiểu câu hỏi của bạn.";
};

const handleChat = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message || !message.trim()) {
      return res.status(400).json({ message: "Vui lòng nhập tin nhắn." });
    }

    if (isGreetingOrIntro(message)) {
      return res.json({ reply: SEARCH_HINT_REPLY, properties: [] });
    }

    // Câu hỏi không liên quan phòng trọ → trả lời tự do
    if (!hasRoomSearchSignal(message)) {
      try {
        const reply = await callGroqGeneral(message);
        return res.json({ reply, properties: [] });
      } catch (err) {
        console.warn("Groq general error:", err.message);
        return res.json({
          reply: "Xin lỗi, mình chưa thể trả lời câu hỏi này. Bạn có cần tìm phòng không?",
          properties: [],
        });
      }
    }

    const [districts, roomTypes] = await Promise.all([District.find().lean(), RoomType.find().lean()]);

    let intent;
    try {
      intent = await callGroqAPI(message, districts, roomTypes);
    } catch (groqErr) {
      console.warn("Groq API không khả dụng, dùng parser nội bộ:", groqErr.message);
      intent = parseIntentLocal(message, districts, roomTypes);
    }

    if (!hasEnoughSearchIntent(message, intent)) {
      return res.json({
        reply: intent.reply || SEARCH_HINT_REPLY,
        properties: [],
      });
    }

    const query = { approvalStatus: "approved" };

    if (intent.district) {
      const found = districts.find((d) => d.name.toLowerCase() === intent.district.toLowerCase());
      if (found) query.district = found._id;
    }

    if (intent.roomType) {
      const found = roomTypes.find((r) => r.name.toLowerCase() === intent.roomType.toLowerCase());
      if (found) query.roomType = found._id;
    }

    if (intent.minPrice || intent.maxPrice) {
      query.price = {};
      if (intent.minPrice) query.price.$gte = Number(intent.minPrice);
      if (intent.maxPrice) query.price.$lte = Number(intent.maxPrice);
    }

    const properties = await Property.find(query)
      .populate("roomType")
      .populate("district")
      .populate("area")
      .populate("amenities")
      .sort({ isFeatured: -1, createdAt: -1 })
      .limit(6);

    let reply = intent.reply || "Mình đã tìm được một số phòng phù hợp cho bạn:";
    if (properties.length === 0) {
      reply =
        "Hiện tại chưa có phòng phù hợp với yêu cầu này. Bạn có thể thử đổi khu vực, loại phòng hoặc nới ngân sách thêm một chút nhé.";
    }

    return res.json({ reply, properties });
  } catch (err) {
    console.error("Chatbot error:", err.message);
    return res.status(500).json({ message: "Có lỗi xảy ra, vui lòng thử lại sau." });
  }
};

module.exports = { handleChat };
