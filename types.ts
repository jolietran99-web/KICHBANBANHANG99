
export interface DialogueLine {
  character: string;
  line: string;
}

export interface Scene {
  sceneNumber: number;
  visualDescription: string;
  audioDescription: string;
  dialogue: DialogueLine[];
  veo3Prompt: string;
  sora2Prompt: string;
  imageUrl?: string;
  isGeneratingImage?: boolean;
}

export interface GeneratedScript {
  title: string;
  concept: string;
  targetAudience: string;
  characterVisual: string;
  scenes: Scene[];
}

export enum AspectRatio {
  PORTRAIT = '9:16',
  LANDSCAPE = '16:9',
  SQUARE = '1:1',
  STANDARD = '4:3'
}

export enum VoiceAccent {
  NORTHERN = 'Miền Bắc (Giọng chuẩn / Hà Nội)',
  CENTRAL = 'Miền Trung (Mộc mạc / Chân chất)',
  SOUTHERN = 'Miền Nam (Ngọt ngào / Sài Gòn)',
  WESTERN = 'Miền Tây (Hào sảng / Dân dã)'
}

export enum Category {
  HOUSEHOLD = 'Gia dụng',
  LIFESTYLE = 'Nhà cửa & Đời sống',
  COSMETICS = 'Mỹ phẩm',
  FASHION = 'Thời trang',
  FOOD = 'Ẩm thực',
  TECH = 'Đồ công nghệ',
  TET_DECOR = 'Decor Tết / Lễ hội',
  MOM_BABY = 'Mẹ & Bé',
  PET_CARE = 'Thú cưng',
  HEALTH_SUPPLEMENTS = 'Thực phẩm chức năng',
  ACCESSORIES = 'Phụ kiện & Trang sức',
  SNACKS = 'Đồ ăn vặt',
  BOOKS_EDU = 'Sách & Giáo dục',
  SPORTS = 'Thể thao & Dã ngoại',
  VEHICLE_ACCESSORIES = 'Phụ kiện Ô tô / Xe máy',
  AGRICULTURE = 'Nông sản / Đặc sản'
}

export enum Theme {
  HUMOROUS = 'Hài hước / Lầy lội',
  HUMOR_PROMO_INTERRUPT = 'Hài hước - Nhân vật thứ 3 báo khuyến mãi',
  STORYTELLING = 'Kể chuyện cảm động',
  EXPERT = 'Chuyên gia review',
  DRAMA = 'Drama kịch tính',
  TRENDY = 'Bắt trend TikTok',
  TUTORIAL = 'Hướng dẫn / Mẹo vặt',
  ASMR = 'ASMR / Thư giãn',
  LIVESTREAM = 'Livestream / Sale gấp',
  CINEMATIC = 'Sang trọng / Cinematic',
  DAILY_VLOG = 'Vlog đời thường / Nhật ký',
  TRANSFORMATION = 'Biến hình (Before/After)',
  MYTH_BUSTING = 'Bóc phốt / Sự thật',
  CHALLENGE = 'Thử thách độc lạ',
  ROMANTIC = 'Tình cảm / Cặp đôi',
  Q_A = 'Hỏi đáp nhanh (Q&A)',
  NEWS = 'Bản tin thời sự',
  COMPARISON = 'So sánh đối chiếu',
  MINIMALIST = 'Tối giản / Aesthetic',
  UNBOXING = 'Đập hộp / Unboxing',
  WESTERN_RUSTIC = 'Miền Tây - Dân dã / Miệt vườn',
  WESTERN_LOTO = 'Miền Tây - Rao Lô tô / Hát vè',
  WESTERN_NEIGHBOR = 'Miền Tây - Tình làng nghĩa xóm',
  WESTERN_MODERN = 'Miền Tây - Hai Lúa lên đời',
  WESTERN_BUDDIES = 'Miền Tây - Chí cốt / Nhậu',
  WESTERN_FAMILY = 'Miền Tây - Gia đình vui vẻ',
  WESTERN_RIVER = 'Miền Tây - Thương hồ / Sông nước',
  WESTERN_BOLERO = 'Miền Tây - Trữ tình / Bolero',
  WESTERN_LIVESTREAM = 'Miền Tây - Livestream xả kho',
  WESTERN_TALL_TALE = 'Miền Tây - Bác Ba Phi (Nói quá)',
  AFF_TEST_HOT = 'TikTok Shop - Thử sản phẩm Hot',
  AFF_LIVE_UNBOXING = 'TikTok Shop - Livestream Unboxing Hot',
  AFF_COMBO = 'TikTok Shop - Chia sẻ Combo Trending',
  AFF_TREND_PRODUCT = 'TikTok Shop - Bắt trend cùng sản phẩm',
  AFF_POPULAR_REVIEW = 'TikTok Shop - Review sản phẩm phổ biến',
  BEAUTY_ROUTINE = 'Làm đẹp - Skincare Routine',
  BEAUTY_TEST = 'Làm đẹp - Test đồ Makeup trực tiếp',
  BEAUTY_REVIEW_DETAIL = 'Làm đẹp - Review chi tiết (Son/Tẩy trang...)',
  BEAUTY_SEASONAL = 'Làm đẹp - Xu hướng mùa mới',
  BEAUTY_CHALLENGE = 'Làm đẹp - Thử thách Makeup',
  FASHION_MIX = 'Thời trang - Mix & Match / Phối đồ',
  FASHION_OOTD = 'Thời trang - OOTD (Đi làm/Đi chơi)',
  FASHION_REVIEW_HOT = 'Thời trang - Review đồ Hot',
  FASHION_TRY_ON = 'Thời trang - Video thử đồ (Try-on Haul)',
  FASHION_ACCESSORIES = 'Thời trang - Hướng dẫn phối phụ kiện',
  HOME_GADGET = 'Gia dụng - Review tiện ích',
  HOME_GUIDE = 'Gia dụng - Hướng dẫn sử dụng',
  HOME_PROBLEM = 'Gia dụng - Giải quyết vấn đề (Life hack)',
  HOME_SPACE = 'Gia dụng - Tối ưu không gian sống',
  HOME_DECOR = 'Gia dụng - Decor nhà cửa',
  REVIEW_RESULT = 'Review - Kết quả sau sử dụng (Before/After)',
  REVIEW_COMPARE = 'Review - So sánh sản phẩm (Battle)',
  REVIEW_HONEST = 'Review - Có nên mua không? (Honest Review)',
  REVIEW_TREND_UPDATE = 'Review - Cập nhật Trend ngành hàng',
  REVIEW_SERIES_30 = 'Review - Series 30 ngày trải nghiệm',
  FOOD_MUKBANG = 'Ẩm thực - Mukbang / Ăn ngon miệng',
  FOOD_COOKING = 'Ẩm thực - Vào bếp cùng tôi (Cooking ASMR)',
  FOOD_STREET = 'Ẩm thực - Review món ngon đường phố',
  FOOD_RECIPE = 'Ẩm thực - Chia sẻ công thức pha chế/nấu ăn',
  TECH_SETUP = 'Công nghệ - Setup góc làm việc / Gaming',
  TECH_PERFORMANCE = 'Công nghệ - Test hiệu năng cực gắt',
  TECH_TRICKS = 'Công nghệ - Mẹo hay (Tips & Tricks)',
  MOM_DIARY = 'Mẹ & Bé - Nhật ký bỉm sữa',
  MOM_TIPS = 'Mẹ & Bé - Mẹo chăm con nhàn tênh',
  KID_REACTION = 'Mẹ & Bé - Phản ứng ngộ nghĩnh của bé',
  FITNESS_WORKOUT = 'Sức khỏe - Buổi tập năng lượng (Workout)',
  HEALTHY_EAT = 'Sức khỏe - Eat Clean / Dinh dưỡng',
  PET_POV = 'Thú cưng - Góc nhìn thú cưng (Pet POV)',
  PET_FUNNY = 'Thú cưng - Khoảnh khắc Boss hài hước',
  TRAVEL_CHECKIN = 'Du lịch - Check-in địa điểm Hot',
  TRAVEL_PACKING = 'Du lịch - Xếp hành lý thông minh',
  SEASONAL_SALE = 'Sự kiện - Săn Sale ngày đôi / Lễ hội',
  GIFT_IDEA = 'Sự kiện - Gợi ý quà tặng ý nghĩa',
  INSPIRATION = 'Cảm xúc - Truyền cảm hứng / Động lực',
  EDU_KNOWLEDGE = 'Kiến thức - Chia sẻ sự thật thú vị'
}

export enum MovementStyle {
  STATIC_FOCUS = 'Tĩnh (Static Focus) - Tập trung chi tiết',
  CINEMATIC_PAN = 'Pan chậm (Cinematic Pan) - Sang trọng',
  HANDHELD_REALISM = 'Cầm tay (Handheld) - Đời thực',
  FPV_POV = 'Góc nhìn thứ nhất (FPV/POV)',
  ORBIT_360 = 'Xoay vòng 360 (Orbit)',
  SLOW_MOTION = 'Slow Motion - Chuyển động chậm',
  FAST_PACED = 'Tiết tấu nhanh (Fast Paced/Timelapse)',
  DOLLY_ZOOM = 'Dolly Zoom - Hiệu ứng chiều sâu',
  CRANE_SHOT = 'Crane Shot - Góc quay từ trên cao',
  WHIP_TRANSITION = 'Whip Pan - Chuyển cảnh vút nhanh',
  RACK_FOCUS = 'Rack Focus - Chuyển điểm nét',
  STOP_MOTION = 'Stop Motion - Hoạt hình tĩnh vật',
  DRONE_AERIAL = 'Flycam/Drone - Bay lượn hùng vĩ',
  GLITCH_FX = 'Glitch Effect - Nhiễu kỹ thuật số',
  SMOOTH_GIMBAL = 'Gimbal - Mượt mà trôi chảy',
  ACTION_SHAKE = 'Action Shake - Rung lắc kịch tính',
  CRASH_ZOOM = 'Crash Zoom - Phóng to đột ngột',
  PARALLAX = 'Parallax - Hiệu ứng 3D tách lớp',
  LOW_ANGLE = 'Góc thấp (Low Angle) - Quyền lực',
  DUTCH_ANGLE = 'Góc nghiêng (Dutch Angle) - Độc đáo'
}

export enum Setting {
  ARCH_PENTHOUSE = 'Kiến trúc - Penthouse / Căn hộ hạng sang',
  ARCH_MODERN_VILLA = 'Kiến trúc - Biệt thự hiện đại (Modern Villa)',
  ARCH_CLASSIC_VILLA = 'Kiến trúc - Biệt thự cổ điển châu Âu',
  ARCH_DUPLEX = 'Kiến trúc - Duplex / Sky Villa',
  ARCH_SHOWROOM = 'Kiến trúc - Showroom cao cấp (Xe/Đồng hồ/Thời trang)',
  ARCH_HOTEL_5S = 'Kiến trúc - Khách sạn 5-6 sao',
  ARCH_HOTEL_LOBBY = 'Kiến trúc - Sảnh khách sạn sang trọng',
  ARCH_PRESIDENTIAL = 'Kiến trúc - Phòng tổng thống (Presidential Suite)',
  ARCH_VIP_LOUNGE = 'Kiến trúc - Lounge VIP',
  ARCH_PRIVATE_CLUB = 'Kiến trúc - Private Club',
  LIFE_LIVING_ROOM = 'Lifestyle - Phòng khách nội thất Designer',
  LIFE_MASTER_BED = 'Lifestyle - Phòng ngủ Master sang trọng',
  LIFE_BATHROOM = 'Lifestyle - Phòng tắm Marble / Bồn tắm view lớn',
  LIFE_CLOSET = 'Lifestyle - Phòng thay đồ (Walk-in Closet)',
  LIFE_WINE_ROOM = 'Lifestyle - Phòng rượu / Hầm rượu vang',
  LIFE_CIGAR_ROOM = 'Lifestyle - Phòng Cigar / Whisky Room',
  LIFE_CEO_OFFICE = 'Lifestyle - Phòng làm việc CEO / Doanh nhân',
  LIFE_SPA = 'Lifestyle - Không gian Spa & Wellness cao cấp',
  OUT_INFINITY_POOL = 'Ngoài trời - Hồ bơi vô cực (Infinity Pool)',
  OUT_GARDEN = 'Ngoài trời - Sân vườn biệt thự cao cấp',
  OUT_BALCONY = 'Ngoài trời - Ban công view Skyline thành phố',
  OUT_ROOFTOP = 'Ngoài trời - Sân thượng (Rooftop) sang trọng',
  OUT_BEACH = 'Ngoài trời - Bãi biển riêng (Private Beach)',
  OUT_RESORT = 'Ngoài trời - Resort cao cấp',
  OUT_GOLF = 'Ngoài trời - Sân Golf',
  OUT_MARINA = 'Ngoài trời - Bến du thuyền (Marina)',
  VEHICLE_SUPERCAR = 'Phương tiện - Siêu xe (Ferrari/Lamborghini/Rolls-Royce)',
  VEHICLE_SEDAN = 'Phương tiện - Xe Sedan hạng sang (Maybach/S-Class)',
  VEHICLE_FIRST_CLASS = 'Phương tiện - Khoang thương gia / Hạng nhất máy bay',
  VEHICLE_PRIVATE_JET = 'Phương tiện - Phi cơ riêng (Private Jet)',
  VEHICLE_YACHT = 'Phương tiện - Du thuyền / Yacht',
  VEHICLE_HELICOPTER = 'Phương tiện - Trực thăng',
  BIZ_BOARDROOM = 'Thương mại - Phòng họp hội đồng quản trị',
  BIZ_OFFICE_CORP = 'Thương mại - Văn phòng tập đoàn quốc tế',
  BIZ_FINANCE = 'Thương mại - Trung tâm tài chính',
  BIZ_CONTRACT = 'Thương mại - Không gian ký kết hợp đồng VIP',
  BIZ_EVENT_LAUNCH = 'Thương mại - Sự kiện ra mắt sản phẩm VIP',
  FASHION_STUDIO = 'Thời trang - Studio High-end',
  FASHION_FITTING = 'Thời trang - Phòng thử đồ sang trọng',
  FASHION_BACKSTAGE = 'Thời trang - Backstage Fashion Show',
  FASHION_BOUTIQUE = 'Thời trang - Boutique Luxury Brand',
  FASHION_BESPOKE = 'Thời trang - Không gian đo may Bespoke',
  FASHION_MAKEUP = 'Thời trang - Phòng trang điểm chuyên nghiệp',
  ART_GALLERY = 'Nghệ thuật - Gallery nghệ thuật',
  ART_MUSEUM = 'Nghệ thuật - Bảo tàng',
  ART_OPERA = 'Nghệ thuật - Nhà hát Opera / Phòng hòa nhạc',
  ART_DISPLAY = 'Nghệ thuật - Không gian trưng bày tác phẩm',
  ART_LIBRARY = 'Nghệ thuật - Thư viện cổ / Thư viện cá nhân',
  TECH_SMARTHOME = 'Công nghệ - Smart Home cao cấp',
  TECH_MINIMAL = 'Công nghệ - Không gian tối giản (Minimal Luxury)',
  TECH_STARTUP = 'Công nghệ - Văn phòng Startup công nghệ cao',
  TECH_FUTURISTIC = 'Công nghệ - Studio Futuristic',
  EVENT_COCKTAIL = 'Sự kiện - Tiệc Cocktail sang trọng',
  EVENT_GALA = 'Sự kiện - Gala Dinner',
  EVENT_PRIVATE_PARTY = 'Sự kiện - Private Party',
  EVENT_NETWORKING = 'Sự kiện - Networking giới thượng lưu',
  ABSTRACT_MINIMAL = 'Trừu tượng - Background tối giản ánh sáng nghệ thuật',
  ABSTRACT_GOLD_BLACK = 'Trừu tượng - Không gian Vàng - Đen - Marble',
  ABSTRACT_CINEMATIC = 'Trừu tượng - Cinematic Luxury Light',
  VILLA_EXT_PANORAMA = 'Villa Ngoại thất - Toàn cảnh (Flycam)',
  VILLA_EXT_FACADE = 'Villa Ngoại thất - Mặt tiền chính (Ngày/Đêm)',
  VILLA_EXT_ENTRANCE = 'Villa Ngoại thất - Cổng & Lối vào',
  VILLA_EXT_YARD = 'Villa Ngoại thất - Sân vườn cảnh quan / Hồ cá Koi',
  VILLA_EXT_BBQ = 'Villa Ngoại thất - Khu BBQ ngoài trời',
  VILLA_EXT_POOL_AREA = 'Villa Ngoại thất - Khu vực hồ bơi / Ghế tắm nắng',
  VILLA_EXT_GARAGE = 'Villa Ngoại thất - Garage siêu xe / Driveway',
  VILLA_EXT_ROOFTOP = 'Villa Ngoại thất - Sân thượng view thoáng',
  VILLA_EXT_NIGHT = 'Villa Ngoại thất - Ánh sáng nghệ thuật ban đêm',
  VILLA_INT_FOYER = 'Villa Nội thất - Sảnh vào (Foyer) / Cầu thang nghệ thuật',
  VILLA_INT_LIVING = 'Villa Nội thất - Phòng khách thông tầng',
  VILLA_INT_KITCHEN = 'Villa Nội thất - Bếp mở / Bàn ăn tiệc gia đình',
  VILLA_INT_BED_MASTER = 'Villa Nội thất - Phòng ngủ Master View đẹp',
  VILLA_INT_BATH_MASTER = 'Villa Nội thất - Phòng tắm kính / Bồn nằm',
  VILLA_INT_OFFICE = 'Villa Nội thất - Phòng làm việc / Thư viện tại gia',
  VILLA_INT_CINEMA = 'Villa Nội thất - Phòng chiếu phim / Karaoke',
  VILLA_INT_GYM = 'Villa Nội thất - Phòng Gym / Yoga tại gia',
  VILLA_INT_LOUNGE = 'Villa Nội thất - Phòng Billiards / Bar trong nhà',
  WESTERN_RIVER_MORNING = 'Miền Tây - Dòng sông sương mờ / Bến đò quê',
  WESTERN_FLOATING_MARKET = 'Miền Tây - Chợ nổi / Ghe xuồng thương hồ',
  WESTERN_CANAL_COCONUT = 'Miền Tây - Kênh rạch / Rặng dừa nước',
  WESTERN_RICE_FIELD = 'Miền Tây - Cánh đồng lúa chín / Trâu gặm cỏ',
  WESTERN_FLOOD_SEASON = 'Miền Tây - Mùa nước nổi / Đồng sen / Bãi bồi',
  WESTERN_ORCHARD = 'Miền Tây - Vườn cây ăn trái / Ao cá',
  WESTERN_RURAL_PATH = 'Miền Tây - Đường đất đỏ / Cầu khỉ / Hàng tre',
  WESTERN_HOME_GATE = 'Miền Tây Nhà - Cổng tre / Hàng rào dâm bụt',
  WESTERN_HOME_YARD = 'Miền Tây Nhà - Sân đất / Gốc xoài / Lu nước mưa',
  WESTERN_HOME_PORCH = 'Miền Tây Nhà - Hiên lá / Chõng tre / Võng mắc',
  WESTERN_HOME_GARDEN = 'Miền Tây Nhà - Giàn bầu bí / Chuồng gà vịt / Đống rơm',
  WESTERN_INT_LIVING = 'Miền Tây Nhà - Gian khách / Bộ ván gõ / Bàn thờ tổ tiên',
  WESTERN_INT_FAMILY = 'Miền Tây Nhà - Sinh hoạt chung / Chiếu trải sàn / Radio cũ',
  WESTERN_INT_BEDROOM = 'Miền Tây Nhà - Phòng ngủ giường tre / Mùng trắng',
  WESTERN_KITCHEN_WOOD = 'Miền Tây Bếp - Bếp củi / Chạn bát gỗ / Nồi niêu',
  WESTERN_KITCHEN_MEAL = 'Miền Tây Bếp - Mâm cơm tròn / Sàn bếp ám khói',
  WESTERN_BACKYARD_POND = 'Miền Tây Sau nhà - Cầu ao / Lu nước / Giàn phơi',
  WESTERN_BACKYARD_RIVER = 'Miền Tây Sau nhà - Bến sông sau nhà / Ghe buộc cọc',
  WESTERN_NIGHT_PEACE = 'Miền Tây Đêm - Đèn dầu / Tiếng ếch nhái / Yên bình',
  STUDIO_SOLID_COLOR = 'Studio - Phông nền màu đơn sắc (Color Block)',
  STUDIO_PRODUCT_PODIUM = 'Studio - Bục trưng bày sản phẩm (Podium)',
  STUDIO_LIVESTREAM = 'Studio - Góc Livestream chuyên nghiệp (Đèn Ring/Micro)',
  STUDIO_GREEN_SCREEN = 'Studio - Phông xanh (Green Screen / Chroma Key)',
  STUDIO_NEON_GAMING = 'Studio - Phòng Gaming / Ánh sáng Neon',
  URBAN_STREET_FOOD = 'Đô thị - Quầy đồ ăn đường phố / Xe đẩy',
  URBAN_COFFEE_SHOP = 'Đô thị - Quán Cafe hiện đại / Co-working',
  URBAN_SUPERMARKET_SHELF = 'Đô thị - Kệ hàng siêu thị / Cửa hàng tiện lợi',
  URBAN_BUS_METRO = 'Đô thị - Bên trong xe Buýt / Tàu điện (Public Transport)',
  URBAN_MOTORBIKE_POV = 'Đô thị - Góc nhìn lái xe máy (POV đường phố)',
  HOME_COZY_CORNER = 'Nhà ở - Góc Chill / Sofa đọc sách',
  HOME_DESK_SETUP = 'Nhà ở - Góc làm việc / Học tập (Desk Setup)',
  HOME_COMPACT_KITCHEN = 'Nhà ở - Căn bếp nhỏ ấm cúng',
  HOME_BALCONY_GARDEN = 'Nhà ở - Ban công trồng cây',
  NATURE_FLOWER_FIELD = 'Thiên nhiên - Cánh đồng hoa rực rỡ',
  NATURE_PINE_FOREST = 'Thiên nhiên - Rừng thông / Cắm trại (Camping)',
  NATURE_MOUNTAIN_HUNT = 'Thiên nhiên - Đỉnh núi săn mây',
  NATURE_STREAM = 'Thiên nhiên - Suối mát / Thác nước',
  EVENT_WEDDING_HALL = 'Sự kiện - Tiệc cưới / Lễ đường lãng mạn',
  ABSTRACT_TEXTURE_MACRO = 'Trừu tượng - Cận cảnh chất liệu (Macro Texture)',
  SALES_CLOTHING_STORE = 'Cửa hàng quần áo - Gương thử đồ / Sào đồ (Fashion Shop)',
  SALES_SHOE_WALL = 'Cửa hàng giày - Tường Sneaker (Sneaker Wall)',
  SALES_COSMETIC_COUNTER = 'Quầy mỹ phẩm Mall - Gương đèn LED (Beauty Counter)',
  SALES_JEWELRY_DISPLAY = 'Tiệm vàng / Trang sức - Tủ kính nhung đỏ',
  SALES_TECH_EXPERIENCE = 'Cửa hàng công nghệ - Bàn trải nghiệm (Tech Store)',
  SALES_GROCERY_LOCAL = 'Tiệm tạp hóa truyền thống (Local Grocery)',
  SALES_PHARMACY = 'Nhà thuốc chuẩn GPP / Quầy thuốc',
  SALES_BOOKSTORE_CAFE = 'Nhà sách kết hợp Cafe (Bookstore)',
  SALES_FLOWER_SHOP = 'Tiệm hoa tươi nghệ thuật (Florist)',
  SALES_BAKERY_DISPLAY = 'Tiệm bánh ngọt - Tủ bánh kem (Bakery)',
  SALES_MARKET_STALL = 'Sạp chợ quần áo / Vải vóc (Traditional Market)',
  SALES_FRUIT_MARKET = 'Chợ đầu mối trái cây (Fruit Market)',
  SALES_NIGHT_MARKET = 'Gian hàng hội chợ / Chợ đêm (Night Market)',
  SALES_WAREHOUSE_PACKING = 'Kho hàng - Khu vực đóng gói (Warehouse/Packing)',
  SALES_GARMENT_WORKSHOP = 'Xưởng may mặc / Thiết kế (Workshop)',
  SALES_SHIPPING_HUB = 'Điểm tập kết hàng hóa / Shipper (Logistics)',
  SALES_UNBOXING_DESK = 'Bàn Unboxing chuyên nghiệp (Top-down view)',
  SALES_FLATLAY_BACKGROUND = 'Nền Flatlay sắp đặt sản phẩm (Decorated Background)',
  SALES_POPUP_STORE = 'Pop-up Store / Kiosk bán hàng di động',
  SALES_WATCH_REPAIR = 'Bàn sửa chữa đồng hồ / Trang sức (Artisan Desk)'
}

export interface AppState {
  imageFile: File | null;
  imagePreview: string | null;
  category: Category | string;
  theme: Theme | string;
  movementStyle: MovementStyle | string;
  setting: Setting | string;
  voiceAccent: VoiceAccent | string;
  aspectRatio: AspectRatio | string;
  isGenerating: boolean;
  script: GeneratedScript | null;
  error: string | null;
}
