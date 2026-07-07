
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Category, Theme, MovementStyle, GeneratedScript } from "../types";

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = (error) => reject(error);
  });
};

const scriptSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "Tiêu đề hấp dẫn cho video/bài viết" },
    concept: { type: Type.STRING, description: "Mô tả ngắn gọn ý tưởng cốt lõi" },
    targetAudience: { type: Type.STRING, description: "Đối tượng khách hàng mục tiêu" },
    characterVisual: { type: Type.STRING, description: "Mô tả CỰC KỲ CHI TIẾT ngoại hình nhân vật chính. PHẢI BAO GỒM: Giới tính, Tuổi, Dân tộc, Hình dáng khuôn mặt, Kiểu tóc (độ dài, màu sắc, kiểu dáng), CHI TIẾT TRANG PHỤC (Loại áo, màu áo, họa tiết). MÔ TẢ NÀY SẼ DÙNG ĐỂ TẠO ẢNH GIỐNG HỆT NHAU." },
    scenes: {
      type: Type.ARRAY,
      description: "Danh sách các phân cảnh",
      items: {
        type: Type.OBJECT,
        properties: {
          sceneNumber: { type: Type.INTEGER },
          visualDescription: { type: Type.STRING, description: "Mô tả hình ảnh, hành động của nhân vật, góc quay. PHẢI KHỚP HOÀN TOÀN VỚI BỐI CẢNH ĐÃ CHỌN." },
          audioDescription: { type: Type.STRING, description: "Âm thanh nền, hiệu ứng tiếng động (SFX) phù hợp bối cảnh." },
          dialogue: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                character: { type: Type.STRING, description: "Tên nhân vật (ví dụ: Người bán, Khách hàng, MC, Người chen ngang)" },
                line: { type: Type.STRING, description: "Lời thoại chi tiết" }
              },
              required: ["character", "line"]
            }
          },
          veo3Prompt: { 
            type: Type.STRING, 
            description: "Prompt cho video Veo3 (8s). MÔ TẢ HÌNH ẢNH BẰNG TIẾNG ANH. NHƯNG PHẢI NHÚNG LỜI THOẠI TIẾNG VIỆT VÀO SAU MỖI HÀNH ĐỘNG. Ví dụ: 'Character points at the product and says: [Lời thoại tiếng Việt]'." 
          },
          sora2Prompt: { 
            type: Type.STRING, 
            description: "Prompt cho video Sora2 (15s). MÔ TẢ CHI TIẾT BẰNG TIẾNG ANH. PHẢI NHÚNG LỜI THOẠI TIẾNG VIỆT VÀO TRONG PROMPT. Ví dụ: 'The person looks into the camera with a big smile and shouts: [Lời thoại tiếng Việt]'." 
          }
        },
        required: ["sceneNumber", "visualDescription", "audioDescription", "dialogue", "veo3Prompt", "sora2Prompt"]
      }
    }
  },
  required: ["title", "concept", "targetAudience", "characterVisual", "scenes"]
};

export const generateSalesScript = async (
  imageFile: File,
  category: string,
  theme: string,
  setting: string,
  voiceAccent: string,
  movementStyle: string,
  numberOfScenes: number,
  additionalDetails: string = "",
  customCharacterDesc: string = ""
): Promise<GeneratedScript> => {
  if (!process.env.GEMINI_API_KEY) {
    console.warn("GEMINI_API_KEY is missing. Falling back to high-quality Free Mock Mode.");
    return generateMockSalesScript(category, theme, setting, voiceAccent, movementStyle, numberOfScenes, additionalDetails, customCharacterDesc);
  }

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const base64Image = await fileToBase64(imageFile);

  // Logic for Character Description consistency
  const characterInstruction = customCharacterDesc 
    ? `NGƯỜI DÙNG ĐÃ CHỈ ĐỊNH NHÂN VẬT CỤ THỂ. BẠN PHẢI SỬ DỤNG MÔ TẢ SAU CHO TRƯỜNG 'characterVisual' VÀ KHÔNG ĐƯỢC THAY ĐỔI: "${customCharacterDesc}". Hãy đảm bảo nhân vật này phù hợp với bối cảnh nhưng GIỮ NGUYÊN ngoại hình.`
    : `Tự sáng tạo MỘT nhân vật chính (Người thật) duy nhất. Mô tả RẤT CHI TIẾT về trang phục (Outfit) và ngoại hình. Cụ thể loại áo, màu áo, loại quần/váy, kiểu tóc.`;

  // Specific logic for Humor Interruption Theme
  const themeInstruction = theme === "Hài hước - Nhân vật thứ 3 báo khuyến mãi"
    ? `ĐẶC BIỆT: Phong cách là "Hài hước - Nhân vật thứ 3 chen ngang báo khuyến mãi". 
       Kịch bản PHẢI có một nhân vật phụ (Nhân vật thứ 3, ví dụ: Một người lạ, hàng xóm, hoặc kẻ đột nhập vui nhộn) bất ngờ nhảy vào khung hình ở giữa video. 
       Nhân vật này sẽ ngắt lời nhân vật chính để thông báo khuyến mãi (Sale 50%, Mua 1 tặng 1...). 
       Biến cảnh quay đang bình thường trở nên náo loạn và hài hước.`
    : `Phong cách kịch bản: ${theme}`;

  const prompt = `
    Bạn là một đạo diễn và biên kịch quảng cáo hàng đầu Việt Nam.
    Hãy xem hình ảnh sản phẩm được cung cấp.
    Nhiệm vụ: Viết một kịch bản video bán hàng ngắn (TikTok/Reels/Shorts) chi tiết.
    
    Thông tin đầu vào:
    - Danh mục sản phẩm: ${category}
    - ${themeInstruction}
    - Bối cảnh chính (Setting): "${setting}" (Mọi hình ảnh và lời thoại phải xảy ra trong bối cảnh này).
    - Giọng đọc/Vùng miền: ${voiceAccent}
    - Phong cách quay phim: ${movementStyle}
    - Số lượng phân cảnh yêu cầu: CHÍNH XÁC ${numberOfScenes} CẢNH.
    ${additionalDetails ? `- YÊU CẦU ĐẶC BIỆT: "${additionalDetails}" (BẮT BUỘC TUÂN THỦ).` : ''}
    
    YÊU CẦU VỀ TÍNH ĐỒNG NHẤT & CHẤT LƯỢNG:
    1. **Bối cảnh & Lời thoại**: Phải khớp hoàn toàn với nhau. Nếu ở "Cửa hàng tiện lợi", lời thoại phải có tiếng chào khách, tiếng máy tính tiền.
    2. **Nhân vật**: ${characterInstruction}
    3. **Lời thoại trong Prompt Video (BẮT BUỘC)**: Trong trường 'veo3Prompt' và 'sora2Prompt', bạn PHẢI nhúng lời thoại TIẾNG VIỆT vào bên cạnh mô tả tiếng Anh. 
       Ví dụ: "A woman holds the lipstick, looks at the mirror and says: 'Trời ơi cái màu này đỉnh quá xá luôn chị em ơi!' with a surprised face."
    
    4. **Nhân vật thứ 3**: Nếu là kịch bản hài chen ngang, hãy mô tả nhân vật thứ 3 cũng chi tiết không kém nhân vật chính để giữ sự đồng nhất.

    Đầu ra trả về JSON tuân thủ schema đã định nghĩa.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview", 
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: imageFile.type,
              data: base64Image,
            },
          },
          { text: prompt },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: scriptSchema,
        temperature: 0.7,
      },
    });

    if (!response.text) {
      throw new Error("Không nhận được phản hồi từ AI.");
    }

    const jsonResponse = JSON.parse(response.text) as GeneratedScript;
    return jsonResponse;
  } catch (error) {
    console.error("Error generating script:", error);
    throw error;
  }
};

export const generateSceneImage = async (
  productImageFile: File,
  characterVisual: string,
  sceneDescription: string,
  aspectRatio: string = '9:16',
  referenceImageBase64: string | null = null
): Promise<string> => {
  if (!process.env.GEMINI_API_KEY) {
    console.warn("GEMINI_API_KEY is missing. Falling back to high-quality Free Mock Image.");
    return generateMockSceneImage(characterVisual, sceneDescription, aspectRatio);
  }
  
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const productBase64 = await fileToBase64(productImageFile);
  
  const parts: any[] = [];
  
  parts.push({
    inlineData: {
      mimeType: productImageFile.type,
      data: productBase64,
    },
  });

  let imagePrompt = "";

  const consistencyInstruction = `
    CRITICAL INSTRUCTION - FACE & OUTFIT LOCK:
    The Main Character MUST look EXACTLY the same. 
    CHARACTER DESCRIPTION: "${characterVisual}"
    - SAME FACE, SAME HAIR, SAME OUTFIT (Color and Style).
  `;

  if (referenceImageBase64) {
    const mimeType = referenceImageBase64.startsWith('data:image/jpeg') ? 'image/jpeg' : 'image/png';
    const cleanBase64 = referenceImageBase64.split(',')[1];
    
    parts.push({
      inlineData: {
        mimeType: mimeType,
        data: cleanBase64,
      },
    });

    imagePrompt = `
      Generate a photorealistic scene.
      IMAGE 1: The PRODUCT.
      IMAGE 2: The REFERENCE CHARACTER (Face/Outfit).
      
      ${consistencyInstruction}
      
      SCENE: ${sceneDescription}
      
      REQUIREMENTS:
      1. Character from IMAGE 2 is identical.
      2. Product from IMAGE 1 is present and looks real.
      3. Cinematic lighting, 8k, photorealistic.
    `;
  } else {
    imagePrompt = `
      Generate a high-quality, photorealistic image.
      INPUT IMAGE: The PRODUCT.

      ${consistencyInstruction}
      
      SCENE: ${sceneDescription}
      
      IMPORTANT:
      1. Character is exactly as described.
      2. Realistic commercial photography style.
    `;
  }
  
  parts.push({ text: imagePrompt });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: { parts },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio,
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    
    throw new Error("No image generated");
  } catch (error) {
    console.error("Error generating scene image:", error);
    return "";
  }
};

const mockImages: Record<string, string[]> = {
  "Gia dụng": [
    "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop"
  ],
  "Mỹ phẩm": [
    "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800&auto=format&fit=crop"
  ],
  "Thời trang": [
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&auto=format&fit=crop"
  ],
  "Ẩm thực": [
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&auto=format&fit=crop"
  ],
  "Đồ công nghệ": [
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop"
  ],
  "default": [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&auto=format&fit=crop"
  ]
};

export const generateMockSalesScript = (
  category: string,
  theme: string,
  setting: string,
  voiceAccent: string,
  movementStyle: string,
  numberOfScenes: number,
  additionalDetails: string = "",
  customCharacterDesc: string = ""
): GeneratedScript => {
  const finalCharacterDesc = customCharacterDesc || "Nữ, 24 tuổi, gương mặt thanh tú, vui tươi, mặc chiếc áo phông trẻ trung năng động.";
  
  let endingWord = "nha";
  let greetingWord = "Xin chào mọi người";
  let accentTag = "Miền Nam";
  
  if (voiceAccent.includes("Bắc")) {
    endingWord = "nhé";
    greetingWord = "Chào các bạn nhé";
    accentTag = "Miền Bắc";
  } else if (voiceAccent.includes("Trung")) {
    endingWord = "nè";
    greetingWord = "Chào mọi người nì";
    accentTag = "Miền Trung";
  } else if (voiceAccent.includes("Tây")) {
    endingWord = "nghen";
    greetingWord = "Út xin chào cả nhà";
    accentTag = "Miền Tây";
  }

  const hasInterruption = theme.includes("báo khuyến mãi");

  const scenes: any[] = [];
  for (let i = 1; i <= numberOfScenes; i++) {
    const isInterruptedScene = hasInterruption && i === Math.ceil(numberOfScenes / 2);

    let dialogueLines = [];
    if (isInterruptedScene) {
      dialogueLines = [
        { character: "MC", line: `Đây chính là giải pháp tối ưu cho mọi nhà, chỉ cần dùng thế này ${endingWord}...` },
        { character: "Nhân vật 3", line: "KHOAN ĐÃ! Có ưu đãi sập sàn cực sốc bà con ơi! Đang mua 1 tặng 1 siêu hời luôn!!!" },
        { character: "MC", line: "Ái chà chà! Ở đâu nhảy ra bất thình lình vậy ta? Nhưng nghe hời quá hen!" }
      ];
    } else if (i === 1) {
      dialogueLines = [
        { character: "MC", line: `${greetingWord}! Hôm nay Út muốn giới thiệu một siêu phẩm ${category} chất phát ngất luôn ${endingWord}.` },
        { character: "MC", line: `Nói thiệt là ai bỏ qua món này là tiếc hùi hụi luôn á, cực kỳ cần thiết hén.` }
      ];
    } else if (i === numberOfScenes) {
      dialogueLines = [
        { character: "MC", line: `Sắm liền tay đi bà con cô bác ơi, nhấp vô góc trái màn hình liền ${endingWord}!` },
        { character: "MC", line: "Nhớ ấn theo dõi Út để săn thêm nhiều món đồ xịn sò khác nha!" }
      ];
    } else {
      dialogueLines = [
        { character: "MC", line: `Mọi người dòm kỹ xem thiết kế này sang xịn mịn ghê chưa?` },
        { character: "MC", line: `Dùng ngay tại ${setting} thì đúng chuẩn bài không cần chỉnh luôn.` }
      ];
    }

    scenes.push({
      sceneNumber: i,
      visualDescription: `Cảnh ${i}: Cận cảnh sản phẩm thuộc danh mục ${category} đặt sang trọng trong bối cảnh ${setting}. Di chuyển máy ảnh kiểu ${movementStyle}. Nhân vật chính (${finalCharacterDesc}) đang thực hiện thao tác vô cùng tinh tế.`,
      audioDescription: `Âm thanh nền: Nhạc cụ vui tươi sống động, tiếng chuyển động mượt mà. Giọng đọc chuẩn ${accentTag}.`,
      dialogue: dialogueLines,
      veo3Prompt: `Cinematic commercial scene ${i} of a product for ${category} in ${setting}. Professional lighting, 4k. A 24-year-old character is presenting the product with a warm expression. Camera style: ${movementStyle}.`,
      sora2Prompt: `High-quality cinematic 15s video. Photorealistic detail of ${category} product in ${setting}. The character (${finalCharacterDesc}) looks into the camera with excitement.`
    });
  }

  return {
    title: `[FREE MODE] Kịch Bản Triệu View Cho Ngành ${category}`,
    concept: `Sử dụng phong cách "${theme}" kết hợp bối cảnh "${setting}" để tạo sức hút tự nhiên tối đa.`,
    targetAudience: `Khách hàng hiện đại tìm kiếm sản phẩm tiện dụng, hữu ích trong cuộc sống hàng ngày tại Việt Nam.`,
    characterVisual: finalCharacterDesc,
    scenes
  };
};

export const generateMockSceneImage = async (
  characterVisual: string,
  sceneDescription: string,
  aspectRatio: string = '9:16'
): Promise<string> => {
  let matchedCategory = "default";
  const keys = Object.keys(mockImages);
  for (const key of keys) {
    if (sceneDescription.toLowerCase().includes(key.toLowerCase())) {
      matchedCategory = key;
      break;
    }
  }

  const categoryImages = mockImages[matchedCategory] || mockImages["default"];
  const randomIndex = Math.floor(Math.random() * categoryImages.length);
  return categoryImages[randomIndex];
};
