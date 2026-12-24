// قاعدة بيانات المنيو الأساسية الموحدة: 210 صنفاً حقيقياً بدون تكرار (30 صنفاً لكل قسم من الأقسام الـ 7)
export const BASE_MENU_ITEMS = [
  // ================= 1. ساندوتشات برجر ولحوم (30) =================
  { id: 1, category: "ساندوتشات برجر ولحوم", name: "برجر أبو كيان الجامبو", price: 155, desc: "قطعتين لحم بقري مشوي مع جبنة شيدر وخس وطماطم وصوص خاص", img: "https://www.themealdb.com/images/media/meals/44bzep1761848278.jpg" },
  { id: 2, category: "ساندوتشات برجر ولحوم", name: "برجر كفتة حاتي مشوي", price: 135, desc: "قطعة كفتة بلدي مشوية على الفحم داخل خبز بريوش مع طحينة", img: "https://www.themealdb.com/images/media/meals/lgmnff1763789847.jpg" },
  { id: 3, category: "ساندوتشات برجر ولحوم", name: "برجر ضاني بالزيتون والتزاتزيكي", price: 170, desc: "برجر لحم ضاني متبل مع صوص الزبادي بالخيار والنعناع الطازج", img: "https://www.themealdb.com/images/media/meals/k420tj1585565244.jpg" },
  { id: 4, category: "ساندوتشات برجر ولحوم", name: "برجر دجاج وحلومي مشوي", price: 145, desc: "صدر دجاج مشوي مع شريحة جبنة حلومي ذهبية وصوص كريمي", img: "https://www.themealdb.com/images/media/meals/vdwloy1713225718.jpg" },
  { id: 5, category: "ساندوتشات برجر ولحوم", name: "ساندوتش تشيفيتو لحم مشوي", price: 160, desc: "شرائح ستيك لحم مشوية مع جبنة سايحة وخس وطماطم ومخلل", img: "https://www.themealdb.com/images/media/meals/j80gmw1764372176.jpg" },
  { id: 6, category: "ساندوتشات برجر ولحوم", name: "ساندوتش كوبيان محمص بالجبنة", price: 150, desc: "خبز فرنسي محمص محشو لحم بقري متبل وجبنة سويسرية ذائبة", img: "https://www.themealdb.com/images/media/meals/djdg8l1784578885.jpg" },
  { id: 7, category: "ساندوتشات برجر ولحوم", name: "ساندوتش لازانيا لحم بالجبن", price: 140, desc: "خبز محمص محشو لحم مفروم متبل مع صلصة طماطم وموتزاريلا", img: "https://www.themealdb.com/images/media/meals/xr0n4r1576788363.jpg" },
  { id: 8, category: "ساندوتشات برجر ولحوم", name: "ساندوتش ماك آند تشيز مشوي", price: 125, desc: "خبز زبدة مقرمش محشو مكرونة بالجبنة الشيدر الغنية", img: "https://www.themealdb.com/images/media/meals/xutquv1505330523.jpg" },
  { id: 9, category: "ساندوتشات برجر ولحوم", name: "ساندوتش تركي باجيت فاخر", price: 130, desc: "شرائح ديك رومي متبلة في خبز باجيت مع جزر مخلل وصوص خاص", img: "https://www.themealdb.com/images/media/meals/1wj8w31763781990.jpg" },
  { id: 10, category: "ساندوتشات برجر ولحوم", name: "ساندوتش باجيت لحم متبل", price: 135, desc: "خبز باجيت طازج محشو لحم مشوي وخضروات مقرمشة وصوص حار", img: "https://www.themealdb.com/images/media/meals/o93jur1782769321.jpg" },
  { id: 11, category: "ساندوتشات برجر ولحوم", name: "راب شاورما لحم بلدي", price: 115, desc: "شرائح شاورما لحم متبلة ملفوفة في خبز صاج مع بصل وطحينة", img: "https://www.themealdb.com/images/media/meals/swo87v1763595282.jpg" },
  { id: 12, category: "ساندوتشات برجر ولحوم", name: "شاورما لحم شرقي بالعيش", price: 120, desc: "لحم شاورما على السيخ مع طماطم وبقدونس وطحينة سمسم", img: "https://www.themealdb.com/images/media/meals/kcv6hj1598733479.jpg" },
  { id: 13, category: "ساندوتشات برجر ولحوم", name: "شاورما خبز عربي محمص", price: 110, desc: "خبز عربي محمص محشو شاورما لحم ومخلل خيار وصوص تومية", img: "https://www.themealdb.com/images/media/meals/i8l2fu1763742525.jpg" },
  { id: 14, category: "ساندوتشات برجر ولحوم", name: "راب ضاني بالكمون ومايونيز حار", price: 145, desc: "لحم ضاني متبل بالكمون مع كول سلو مقرمش وصوص سبايسي", img: "https://www.themealdb.com/images/media/meals/jyylmo1763790808.jpg" },
  { id: 15, category: "ساندوتشات برجر ولحوم", name: "ساندوتش فلافل بيتا بالطحينة", price: 55, desc: "طعمية مصرية مقرمشة في خبز بيتا مع سلطة طحينة ومخلل", img: "https://www.themealdb.com/images/media/meals/ae6clc1760524712.jpg" },
  { id: 16, category: "ساندوتشات برجر ولحوم", name: "ساندوتش مفتوح بالبطاطس والجبن", price: 85, desc: "خبز ريفي محمص مع بطاطس متبلة وصوص جبنة وأعشاب طازجة", img: "https://www.themealdb.com/images/media/meals/wooxjq1784663522.jpg" },
  { id: 17, category: "ساندوتشات برجر ولحوم", name: "برجر دبل تشيز بيف كلاسيك", price: 165, desc: "شريحتين لحم بقري طازج مع طبقتين جبنة شيدر وصوص كلاسيك", img: "https://www.themealdb.com/images/media/meals/44bzep1761848278.jpg" },
  { id: 18, category: "ساندوتشات برجر ولحوم", name: "ساندوتش كفتة جريل بالصوص الأحمر", price: 115, desc: "كرات كفتة لحم بلدي مشوية بصلصة طماطم متبلة وأعشاب", img: "https://www.themealdb.com/images/media/meals/8rfd4q1764112993.jpg" },
  { id: 19, category: "ساندوتشات برجر ولحوم", name: "برجر سماش بالبصل المكرمل", price: 150, desc: "برجر لحم بقري مفروم سماش مع بصل مكرمل وصوص سموكي", img: "https://www.themealdb.com/images/media/meals/lgmnff1763789847.jpg" },
  { id: 20, category: "ساندوتشات برجر ولحوم", name: "ستيك بانيه بقري مقرمش", price: 165, desc: "شريحة لحم بقري متبلة ومقلية مقرمشة بالبقسماط الذهبي", img: "https://www.themealdb.com/images/media/meals/lmwaf61783805434.jpg" },
  { id: 21, category: "ساندوتشات برجر ولحوم", name: "ساندوتش ستيك دايان بالمشروم", price: 175, desc: "لحم ستيك طري مع صوص المشروم الكريمي والفلفل الأسود", img: "https://www.themealdb.com/images/media/meals/vussxq1511882648.jpg" },
  { id: 22, category: "ساندوتشات برجر ولحوم", name: "فطيرة لحم بلدي جامايكية", price: 85, desc: "عجينة ذهبية هشة محشوة لحم مفروم متبل بالبهارات الحارة", img: "https://www.themealdb.com/images/media/meals/wsqqsw1515364068.jpg" },
  { id: 23, category: "ساندوتشات برجر ولحوم", name: "إمباناداس لحم بلدي مخبوزة", price: 90, desc: "فطائر مقرمشة محشوة لحم بقري مفروم وبصل وزيتون", img: "https://www.themealdb.com/images/media/meals/q99te31763075494.jpg" },
  { id: 24, category: "ساندوتشات برجر ولحوم", name: "برجر ضاني بالأعشاب المتوسطية", price: 165, desc: "لحم ضاني مفروم مشوي على الفحم مع صوص لبنة وخس", img: "https://www.themealdb.com/images/media/meals/k420tj1585565244.jpg" },
  { id: 25, category: "ساندوتشات برجر ولحوم", name: "أريبا لحم متبل بالجبنة", price: 120, desc: "خبز ذرة محمص محشو شرائح لحم متبلة وجبنة موتزاريلا سايحة", img: "https://www.themealdb.com/images/media/meals/jgl9qq1764437635.jpg" },
  { id: 26, category: "ساندوتشات برجر ولحوم", name: "أريبا لحم وفاصوليا سوداء", price: 115, desc: "وجبة لحم مفروم متبل مع فاصوليا سوداء وخبز أريبا محمص", img: "https://www.themealdb.com/images/media/meals/13fg4j1764441982.jpg" },
  { id: 27, category: "ساندوتشات برجر ولحوم", name: "كابسالون شاورما وبطاطس بالجبن", price: 135, desc: "طبقات بطاطس مقلية وشاورما لحم مشوية مغطاة بجبنة سايحة", img: "https://www.themealdb.com/images/media/meals/sxysrt1468240488.jpg" },
  { id: 28, category: "ساندوتشات برجر ولحوم", name: "ساندوتش تشيكن فيليه مقرمش", price: 125, desc: "صدر دجاج مقرمش ذهبي مع خيار مخلل ومايونيز في خبز بريوش", img: "https://www.themealdb.com/images/media/meals/sbx7n71587673021.jpg" },
  { id: 29, category: "ساندوتشات برجر ولحوم", name: "مطبق لحم بلدي بالبيض والخضار", price: 95, desc: "رقاق مطبق محشو لحم بلدي مفروم وخضار وبيض محمص على الصاج", img: "https://www.themealdb.com/images/media/meals/i5o2b61763739053.jpg" },
  { id: 30, category: "ساندوتشات برجر ولحوم", name: "كرات لحم بالبهارات الشرقية", price: 130, desc: "كرات لحم ضاني مشوية بصوص مشمش وتوابل شرقية مميزة", img: "https://www.themealdb.com/images/media/meals/72fgzj1764109947.jpg" },

  // ================= 2. دجاج ومقرمشات (30) =================
  { id: 31, category: "دجاج ومقرمشات", name: "دجاج كنتاكي مقرمش بالخلطة السرية", price: 185, desc: "قطع دجاج مقلية ذهبية مقرمشة من بره وطرية من جوه", img: "https://www.themealdb.com/images/media/meals/40r49m1763197022.jpg" },
  { id: 32, category: "دجاج ومقرمشات", name: "أجنحة دجاج إكسترا كرسبي", price: 135, desc: "أجنحة دجاج مقرمشة جداً متبلة بالتوابل الخاصة والصوص", img: "https://www.themealdb.com/images/media/meals/feh9k21784665694.jpg" },
  { id: 33, category: "دجاج ومقرمشات", name: "أجنحة دجاج بالكمون والليمون والثوم", price: 130, desc: "أجنحة مشوية بنكهة الليمون والثوم والكمون الشرقي الأصيل", img: "https://www.themealdb.com/images/media/meals/4hzyvq1763792564.jpg" },
  { id: 34, category: "دجاج ومقرمشات", name: "شاورما دجاج بصوص الثوم والزبادي", price: 110, desc: "شرائح دجاج متبلة ومشوية مع صوص زبادي بالثوم والأعشاب", img: "https://www.themealdb.com/images/media/meals/hcg6l91763596970.jpg" },
  { id: 35, category: "دجاج ومقرمشات", name: "ساندوتش تشيك فيليه كرسبي", price: 125, desc: "صدر دجاج مقلي ذهبي في خبز طري مع خس ومخلل", img: "https://www.themealdb.com/images/media/meals/sbx7n71587673021.jpg" },
  { id: 36, category: "دجاج ومقرمشات", name: "دجاج لولي بوب مقرمش", price: 140, desc: "دبابيس دجاج مقرمشة متبلة بصوص سبايسي حلو ولاذع", img: "https://www.themealdb.com/images/media/meals/nz0lg71784671684.jpg" },
  { id: 37, category: "دجاج ومقرمشات", name: "قطع دجاج كاراجي الياباني", price: 145, desc: "مكعبات دجاج مقرمشة متبلة بالزنجبيل والثوم والصويا", img: "https://www.themealdb.com/images/media/meals/tyywsw1505930373.jpg" },
  { id: 38, category: "دجاج ومقرمشات", name: "دجاج تندوري مشوي ع الفحم", price: 175, desc: "نصف دجاجة متبلة بالزبادي وبهارات التندوري الهندية", img: "https://www.themealdb.com/images/media/meals/qptpvt1487339892.jpg" },
  { id: 39, category: "دجاج ومقرمشات", name: "أسياخ شيش دجاج مدخن", price: 160, desc: "أسياخ دجاج مشوية على اللهب بتتبيلة مدخنة وفلفل ألوان", img: "https://www.themealdb.com/images/media/meals/3um6il1763794322.jpg" },
  { id: 40, category: "دجاج ومقرمشات", name: "كباب دجاج بالكاري الأحمر", price: 155, desc: "أسياخ دجاج متبلة بصوص الكاري الأحمر والأعشاب الطازجة", img: "https://www.themealdb.com/images/media/meals/prjve31763486864.jpg" },
  { id: 41, category: "دجاج ومقرمشات", name: "دجاج مندي خليجي بالأرز البسمتي", price: 210, desc: "نصف دجاجة مندي طرية مع أرز بسمتي مدخن بالمكسرات", img: "https://www.themealdb.com/images/media/meals/er4d081765186828.jpg" },
  { id: 42, category: "دجاج ومقرمشات", name: "دجاج ستيكي بصوص العسل والسمسم", price: 155, desc: "قطع دجاج مقلية مغطاة بصوص عسل وسمسم محمص شهي", img: "https://www.themealdb.com/images/media/meals/cj56fs1762340001.jpg" },
  { id: 43, category: "دجاج ومقرمشات", name: "دجاج سويت آند ساور آسيوي", price: 150, desc: "قطع دجاج كرسبي مع فلفل ألوان وأناناس وصوص حلو وحامض", img: "https://www.themealdb.com/images/media/meals/arzs741766434335.jpg" },
  { id: 44, category: "دجاج ومقرمشات", name: "دجاج أورنج تشاينيز مقرمش", price: 155, desc: "صدور دجاج مقلية بصوص البرتقال المنعش والسمسم المحمص", img: "https://www.themealdb.com/images/media/meals/s73ytv1765567838.jpg" },
  { id: 45, category: "دجاج ومقرمشات", name: "دجاج جنرال تسو سبايسي", price: 160, desc: "دجاج مقرمش مغلف بصلصة فلفل حار وثوم وزنجبيل", img: "https://www.themealdb.com/images/media/meals/1529444113.jpg" },
  { id: 46, category: "دجاج ومقرمشات", name: "دجاج كونج باو بالمكسرات", price: 165, desc: "قطع دجاج مشوحة مع فول سوداني محمص وفلفل حار وخضار", img: "https://www.themealdb.com/images/media/meals/1525872624.jpg" },
  { id: 47, category: "دجاج ومقرمشات", name: "دجاج كاتسو كاري مقرمش", price: 170, desc: "فيليه دجاج بانيه مقرمش مع أرز أبيض وصوص الكاري الذهبي", img: "https://www.themealdb.com/images/media/meals/vwrpps1503068729.jpg" },
  { id: 48, category: "دجاج ومقرمشات", name: "دجاج بالمسطردة والكريمة", price: 165, desc: "صدور دجاج مطهوة بصوص الكريمة الغنية والمسطردة الدافئة", img: "https://www.themealdb.com/images/media/meals/4htbtm1783803558.jpg" },
  { id: 49, category: "دجاج ومقرمشات", name: "أرز مقلي بقطع الدجاج والخضار", price: 120, desc: "أرز بسمتي مقلي على الووك مع قطع دجاج وبيض وبصل أخضر", img: "https://www.themealdb.com/images/media/meals/wuyd2h1765655837.jpg" },
  { id: 50, category: "دجاج ومقرمشات", name: "دجاج هاندي بالبهارات الهندية", price: 160, desc: "قطع دجاج مطهوة في صلصة كريمية غنية بالبهارات والكزبرة", img: "https://www.themealdb.com/images/media/meals/wyxwsp1486979827.jpg" },
  { id: 51, category: "دجاج ومقرمشات", name: "دجاج مشوح بالريحان والفلفل الحار", price: 150, desc: "دجاج متبل مشوح سريع مع فلفل أحمر حار وأوراق ريحان طازجة", img: "https://www.themealdb.com/images/media/meals/el64dy1763483009.jpg" },
  { id: 52, category: "دجاج ومقرمشات", name: "دجاج كرسبي بالعسل والبروكلي", price: 165, desc: "دجاج مقلي ذهبي مع بطاطس مشوية وبروكلي مقرمش بصوص بلسميك", img: "https://www.themealdb.com/images/media/meals/020z181619788503.jpg" },
  { id: 53, category: "دجاج ومقرمشات", name: "دجاج مشوي إسباني بالبابريكا", price: 160, desc: "أوراك دجاج مشوية بالبابريكا المدخنة والزيتون والفلفل", img: "https://www.themealdb.com/images/media/meals/pqulvm1763282839.jpg" },
  { id: 54, category: "دجاج ومقرمشات", name: "دجاج بالكاري والبطاطس المتبلة", price: 155, desc: "قطع دجاج طرية مطهوة مع بطاطس ذهبية وبهارات كاري أصلية", img: "https://www.themealdb.com/images/media/meals/9ya6o71780262651.jpg" },
  { id: 55, category: "دجاج ومقرمشات", name: "دجاج بالكسكس المغربي والخضار", price: 165, desc: "صدور دجاج مشوية تقدم فوق الكسكس المبهر والحمص والخضار", img: "https://www.themealdb.com/images/media/meals/qxytrx1511304021.jpg" },
  { id: 56, category: "دجاج ومقرمشات", name: "دجاج بالبصل والفلفل على الطريقة الباسكية", price: 155, desc: "دجاج مطهو في صلصة طماطم غنية مع فلفل ألوان وثوم", img: "https://www.themealdb.com/images/media/meals/wruvqv1511880994.jpg" },
  { id: 57, category: "دجاج ومقرمشات", name: "فطيرة دجاج بالبطاطس المهروسة", price: 150, desc: "قطع دجاج بصوص كريمي مغطاة بطبقة بطاطس ذهبية بالفرن", img: "https://www.themealdb.com/images/media/meals/uwvxpv1511557015.jpg" },
  { id: 58, category: "دجاج ومقرمشات", name: "دجاج كاري بالمكسرات والكريمة", price: 170, desc: "دجاج غني بالكاجو والكريمة مع بهارات هندية عطرة", img: "https://www.themealdb.com/images/media/meals/yxsurp1511304301.jpg" },
  { id: 59, category: "دجاج ومقرمشات", name: "فطيرة دجاج إسبانية مخبوزة", price: 145, desc: "عجينة مورقة محشوة دجاج متبل وفلفل وبصل ومخبوزة ذهبية", img: "https://www.themealdb.com/images/media/meals/8ovxf41763253962.jpg" },
  { id: 60, category: "دجاج ومقرمشات", name: "تاكو دجاج مقرمش بالجبنة", price: 135, desc: "خبز تاكو محشو دجاج متبل مع صوص سالسا وجبنة شيدر سايحة", img: "https://www.themealdb.com/images/media/meals/kzxflc1763194887.jpg" },

  // ================= 3. وجبات ومكس جريل (30) =================
  { id: 61, category: "وجبات ومكس جريل", name: "كباب أضنة تركي مشوي على الفحم", price: 240, desc: "أسياخ كباب لحم متبل مشوي على الفحم مع خبز وخضار مشوي", img: "https://www.themealdb.com/images/media/meals/04axct1763793018.jpg" },
  { id: 62, category: "وجبات ومكس جريل", name: "ريش ضاني مشوية بالزنجبيل والفلفل", price: 320, desc: "ريش ضاني بلدي مشوية طرية متبلة بالزنجبيل والتوابل الحارة", img: "https://www.themealdb.com/images/media/meals/8xuvhj1763794991.jpg" },
  { id: 63, category: "وجبات ومكس جريل", name: "أسياخ لحم ضاني بالليمون والأعشاب", price: 270, desc: "مكعبات ضاني متبلة بالليمون والزعتر مشوية على الجريل", img: "https://www.themealdb.com/images/media/meals/rjhf741585564676.jpg" },
  { id: 64, category: "وجبات ومكس جريل", name: "مشاوي أسادو أرجنتيني مشكلة", price: 340, desc: "تشكيلة لحوم مشوية على الفحم بنكهة التتبيلة الأصلية", img: "https://www.themealdb.com/images/media/meals/kgfh3q1763075438.jpg" },
  { id: 65, category: "وجبات ومكس جريل", name: "فتة لحم مصرية بالثوم والخل", price: 225, desc: "عيش محمص وأرز مصري وقطع لحم طرية بصلصة الطماطم والخل والثوم", img: "https://www.themealdb.com/images/media/meals/rlwcc51598734603.jpg" },
  { id: 66, category: "وجبات ومكس جريل", name: "أرز سوري باللحم والمكسرات", price: 215, desc: "أرز مبهر بقطع اللحم البلدي المحمرة واللوز والصنوبر المحمص", img: "https://www.themealdb.com/images/media/meals/zg2b9l1760524940.jpg" },
  { id: 67, category: "وجبات ومكس جريل", name: "برياني لحم ضاني بالبهارات", price: 235, desc: "أرز بسمتي بالزعفران مع قطع ضاني طرية وبصل مقرمش", img: "https://www.themealdb.com/images/media/meals/xrttsx1487339558.jpg" },
  { id: 68, category: "وجبات ومكس جريل", name: "أوزي لحم ضاني بالأرز البخاري", price: 245, desc: "أرز بخاري بالجزر والزبيب مع لحم ضاني مشوي بالفرن", img: "https://www.themealdb.com/images/media/meals/kos9av1699014767.jpg" },
  { id: 69, category: "وجبات ومكس جريل", name: "أرز تركي مع لحم ضاني متبل", price: 240, desc: "أرز بسمتي مطهو بالمرقة مع لحم ضاني متبل بالكمون والفلفل", img: "https://www.themealdb.com/images/media/meals/cr2kyr1763793839.jpg" },
  { id: 70, category: "وجبات ومكس جريل", name: "فخذ ضاني مشوي على الطريقة الأرمينية", price: 360, desc: "لحم ضاني مطهو ببطء بالأعشاب والثوم حتى يذوب في الفم", img: "https://www.themealdb.com/images/media/meals/vy6k391780090969.jpg" },
  { id: 71, category: "وجبات ومكس جريل", name: "طاجن لحم ضاني مغربي بالتوابل", price: 255, desc: "لحم ضاني مطهو بالفخار مع بهارات مغربية ومشمش ولوز", img: "https://www.themealdb.com/images/media/meals/yuwtuu1511295751.jpg" },
  { id: 72, category: "وجبات ومكس جريل", name: "موزة ضاني مشوية مع بطاطس حلوة", price: 310, desc: "موزة ضاني دايبة تقدم مع بطاطس حلوة مشوية وصوص غني", img: "https://www.themealdb.com/images/media/meals/7xte3u1763757761.jpg" },
  { id: 73, category: "وجبات ومكس جريل", name: "كتف ضاني مشوي بالقرفة والحمضيات", price: 330, desc: "كتف ضاني طري متبل بالقرفة والبرتقال والشمر المحمص", img: "https://www.themealdb.com/images/media/meals/gr4lo51763791826.jpg" },
  { id: 74, category: "وجبات ومكس جريل", name: "طاجن لحم ضاني بالزبادي في الفرن", price: 245, desc: "طبق ألباني فاخر من اللحم الضاني والأرز المغطى بطبقة زبادي ذهبية", img: "https://www.themealdb.com/images/media/meals/a1mi7t1779643816.jpg" },
  { id: 75, category: "وجبات ومكس جريل", name: "وجبة قلية زارة لحم ضاني تونسي", price: 235, desc: "مكعبات لحم ضاني مشوحة مع الكركم والزعفران والليمون", img: "https://www.themealdb.com/images/media/meals/8x09hy1560460923.jpg" },
  { id: 76, category: "وجبات ومكس جريل", name: "باذنجان محشي مع لحم مشوي وتزاتزيكي", price: 225, desc: "إمام بايلدي مع لحم ضاني مشوي على الفحم وصوص خيار باللبن", img: "https://www.themealdb.com/images/media/meals/ampz9v1763787134.jpg" },
  { id: 77, category: "وجبات ومكس جريل", name: "وجبة ماستاوا لحم ضاني وأرز", price: 210, desc: "وجبة أوزبكية دافئة من اللحم والأرز والحمص والخضار المتبل", img: "https://www.themealdb.com/images/media/meals/4kzx4d1779554755.jpg" },
  { id: 78, category: "وجبات ومكس جريل", name: "كاري روجان جوش لحم ضاني", price: 240, desc: "لحم ضاني مطهو ببطء في صلصة توابل غنية وحارة متوازنة", img: "https://www.themealdb.com/images/media/meals/vvstvq1487342592.jpg" },
  { id: 79, category: "وجبات ومكس جريل", name: "وجبة لحم ضاني بالطماطم والبهارات الحلوة", price: 220, desc: "مكعبات لحم طرية مطهوة بصوص الطماطم والتوابل العطرية", img: "https://www.themealdb.com/images/media/meals/qtwtss1468572261.jpg" },
  { id: 80, category: "وجبات ومكس جريل", name: "طاجن لحم تركي بالأعشاب والزبدة", price: 250, desc: "قطع لحم ضاني مشوحة بالسمن والأعشاب على الطريقة التركية", img: "https://www.themealdb.com/images/media/meals/0p7l6b1763813981.jpg" },
  { id: 81, category: "وجبات ومكس جريل", name: "أوسو بوكو بقري إيطالي بالخضار", price: 295, desc: "شريحة لحم بالعظم مطهوة ببطء مع خضار وصوص طماطم وأعشاب", img: "https://www.themealdb.com/images/media/meals/wwuqvt1487345467.jpg" },
  { id: 82, category: "وجبات ومكس جريل", name: "وجبة ستيك لحم مع نودلز وخضار", price: 215, desc: "شرائح ستيك بقري مشوي فوق سلطة نودلز وخضروات طازجة", img: "https://www.themealdb.com/images/media/meals/st9shl1763755808.jpg" },
  { id: 83, category: "وجبات ومكس جريل", name: "محشي ورق عنب مع مشاوي", price: 185, desc: "أصابع ورق عنب محشوة أرز متبل بالليمون وزيت الزيتون", img: "https://www.themealdb.com/images/media/meals/lqshrh1779648160.jpg" },
  { id: 84, category: "وجبات ومكس جريل", name: "طاجن لحم ضاني مع فاصوليا إسباني", price: 225, desc: "لحم ضاني مطهو بالفرن مع فاصوليا بيضاء وصوص طماطم", img: "https://www.themealdb.com/images/media/meals/9kwatm1763327074.jpg" },
  { id: 85, category: "وجبات ومكس جريل", name: "طاجن لحم بالبطاطس في الفرن", price: 205, desc: "لحم ضاني طري مع شرائح بطاطس محمرة في صوص غني", img: "https://www.themealdb.com/images/media/meals/pn59o51628769837.jpg" },
  { id: 86, category: "وجبات ومكس جريل", name: "فطيرة لحم بالبطاطس الذهبية", price: 190, desc: "لحم مفروم متبل مع خضار مغطى بطبقة بطاطس مشوية بالفرن", img: "https://www.themealdb.com/images/media/meals/pvfkz61761595976.jpg" },
  { id: 87, category: "وجبات ومكس جريل", name: "محشي كرنب باللحم المفروم والأرز", price: 175, desc: "ملفوف محشي أرز ولحم مفروم متبل بالكمون والصلصة", img: "https://www.themealdb.com/images/media/meals/q8sp3j1593349686.jpg" },
  { id: 88, category: "وجبات ومكس جريل", name: "طاجن طماطم محشية لحم متبل", price: 185, desc: "حبات طماطم مشوية بالفرن محشوة لحم ضاني متبل وأعشاب", img: "https://www.themealdb.com/images/media/meals/u55lbp1585564013.jpg" },
  { id: 89, category: "وجبات ومكس جريل", name: "رول لحم ديك رومي مشوي بالتوابل", price: 195, desc: "رغيف ديك رومي متبل ومشوي في الفرن مع صوص طماطم", img: "https://www.themealdb.com/images/media/meals/ypuxtw1511297463.jpg" },
  { id: 90, category: "وجبات ومكس جريل", name: "صينية أرز تركي بالشعرية مع دجاج مشوي", price: 170, desc: "أرز مفلفل بالشعرية المحمرة بالسمن البلدي يقدم مع تتبيلة خاصة", img: "https://www.themealdb.com/images/media/meals/xw1ruy1763786501.jpg" },

  // ================= 4. بيتزا ومقبلات (30) =================
  { id: 91, category: "بيتزا ومقبلات", name: "بيتزا مارجريتا إيطالية كلاسيك", price: 120, desc: "عجينة حجرية رقيقة مع صلصة طماطم وموتزاريلا طبيعية وريحان", img: "https://www.themealdb.com/images/media/meals/x0lk931587671540.jpg" },
  { id: 92, category: "بيتزا ومقبلات", name: "بيتزا ماتامبري أرجنتينية بالجبن", price: 165, desc: "بيتزا غنية بصلصة الطماطم والموتزاريلا الذائبة والزيتون", img: "https://www.themealdb.com/images/media/meals/wf49qs1763075222.jpg" },
  { id: 93, category: "بيتزا ومقبلات", name: "بيتزا كاسافا مقرمشة بالأجبان", price: 145, desc: "عجينة كرسبي مبتكرة مع طبقة سخية من الموتزاريلا والبهارات", img: "https://www.themealdb.com/images/media/meals/lrfdwz1764438393.jpg" },
  { id: 94, category: "بيتزا ومقبلات", name: "بطاطس يوكا مقرمشة في الفرن", price: 55, desc: "أصابع بطاطس مقرمشة متبلة بالبابريكا والثوم مع صوص ديب", img: "https://www.themealdb.com/images/media/meals/j223gc1784579841.jpg" },
  { id: 95, category: "بيتزا ومقبلات", name: "بطاطس بوتين بالجبنة والصوص البني", price: 75, desc: "بطاطس مقلية مغطاة بقطع جبنة سايحة وصوص ديمي جلاس ساخن", img: "https://www.themealdb.com/images/media/meals/uuyrrx1487327597.jpg" },
  { id: 96, category: "بيتزا ومقبلات", name: "بطاطس برافاس سبايسي إسبانية", price: 65, desc: "مكعبات بطاطس مقرمشة بصوص الطماطم الحار والمايونيز", img: "https://www.themealdb.com/images/media/meals/3m8yae1763257951.jpg" },
  { id: 97, category: "بيتزا ومقبلات", name: "بطاطس بالكريمة والجبن السايح", price: 70, desc: "شرائح بطاطس مطهوة بصوص الكريمة والجبنة والأعشاب", img: "https://www.themealdb.com/images/media/meals/v1n3cj1783805938.jpg" },
  { id: 98, category: "بيتزا ومقبلات", name: "أصابع جبنة مقلية مقرمشة", price: 65, desc: "أصابع موتزاريلا ذهبية سايحة تقدم مع صوص مارينارا", img: "https://www.themealdb.com/images/media/meals/7i6csk1780094394.jpg" },
  { id: 99, category: "بيتزا ومقبلات", name: "كرات جبنة بوليتا مقلية", price: 60, desc: "كرات جبنة مقرمشة من الخارج وطرية ذائبة من الداخل", img: "https://www.themealdb.com/images/media/meals/skzd0x1780091674.jpg" },
  { id: 100, category: "بيتزا ومقبلات", name: "بوريك تركي بالجبن والأعشاب", price: 65, desc: "رقائق جلاش مقرمشة محشوة جبنة بيضاء وبقدونس طازج", img: "https://www.themealdb.com/images/media/meals/oal8x31764119345.jpg" },
  { id: 101, category: "بيتزا ومقبلات", name: "فطيرة بوريك شرقية ذهبية", price: 70, desc: "عجينة مورقة مقرمشة بالجبن أو اللحم على الطريقة البلقانية", img: "https://www.themealdb.com/images/media/meals/tkxquw1628771028.jpg" },
  { id: 102, category: "بيتزا ومقبلات", name: "سمبوسك جبن مقلية مقرمشة", price: 55, desc: "فطائر مقلية ذهبية محشوة ميكس جبنة موتزاريلا وشيدر", img: "https://www.themealdb.com/images/media/meals/9tllzd1782853513.jpg" },
  { id: 103, category: "بيتزا ومقبلات", name: "سبرنج رول مقرمش بالخضار", price: 50, desc: "لفائف مقرمشة محشوة خضار طازج مع صوص سويت تشيلي", img: "https://www.themealdb.com/images/media/meals/grhn401765687086.jpg" },
  { id: 104, category: "بيتزا ومقبلات", name: "خبز جبن برازيلي طازج", price: 45, desc: "كرات خبز ساخنة هشة ومقرمشة غنية بالجبنة الذائبة", img: "https://www.themealdb.com/images/media/meals/sl7cr91782588539.jpg" },
  { id: 105, category: "بيتزا ومقبلات", name: "فطيرة بطاطس بولاني أفغانية", price: 60, desc: "عجينة رقيقة محمصة محشوة بطاطس مهروسة متبلة وكرات", img: "https://www.themealdb.com/images/media/meals/de0sns1779555283.jpg" },
  { id: 106, category: "بيتزا ومقبلات", name: "بطاطس محشية على الطريقة الكولومبية", price: 65, desc: "بطاطس ذهبية محشوة تتبيلة شهية وجبنة سايحة", img: "https://www.themealdb.com/images/media/meals/zdyurx1783801146.jpg" },
  { id: 107, category: "بيتزا ومقبلات", name: "فطير مشلتت مصري بالسمن البلدي", price: 95, desc: "فطير مشلتت مورق ساخن يقدم مع عسل أسود وجبنة قديمة", img: "https://www.themealdb.com/images/media/meals/9f4z6v1598734293.jpg" },
  { id: 108, category: "بيتزا ومقبلات", name: "حمص شامي كريمي بزيت الزيتون", price: 35, desc: "حمص مطحون ناعم مع طحينة وليمون ورشة كمون وزيت زيتون", img: "https://www.themealdb.com/images/media/meals/gpon5u1763801180.jpg" },
  { id: 109, category: "بيتزا ومقبلات", name: "بابا غنوج مشوي بالطحينة", price: 35, desc: "باذنجان مشوي على اللهب مهروس مع طحينة وثوم ورمان", img: "https://www.themealdb.com/images/media/meals/dlmh401760524897.jpg" },
  { id: 110, category: "بيتزا ومقبلات", name: "سلطة إزمي تركية حارة", price: 30, desc: "سلطة طماطم وفلفل حار وبقدونس ودبس رمان منعشة", img: "https://www.themealdb.com/images/media/meals/pb6mj11763788331.jpg" },
  { id: 111, category: "بيتزا ومقبلات", name: "طعمية (فلافل) مقرمشة 8 قطع", price: 40, desc: "أقراص فلافل بلدي بالسمسم والكزبرة مقلية طازجة ومقرمشة", img: "https://www.themealdb.com/images/media/meals/u5e9qq1763795441.jpg" },
  { id: 112, category: "بيتزا ومقبلات", name: "مكرونة فيتوتشيني ألفريدو بالكريمة", price: 135, desc: "مكرونة شرائط غنية بصوص الكريمة وجبنة البارميزان والأعشاب", img: "https://www.themealdb.com/images/media/meals/0jv5gx1661040802.jpg" },
  { id: 113, category: "بيتزا ومقبلات", name: "لازانيا لحم بالبشاميل والموتزاريلا", price: 150, desc: "طبقات لازانيا محشوة لحم بلدي مفروم وبشاميل وجبنة محمرة", img: "https://www.themealdb.com/images/media/meals/wtsvxx1511296896.jpg" },
  { id: 114, category: "بيتزا ومقبلات", name: "سلطة مكرونة متوسطية بالزيتون", price: 65, desc: "مكرونة باردة مع خضروات طازجة وزيتون وجبنة فيتا وريحان", img: "https://www.themealdb.com/images/media/meals/wvqpwt1468339226.jpg" },
  { id: 115, category: "بيتزا ومقبلات", name: "مكرونة سورية بصلصة الطماطم والأعشاب", price: 95, desc: "إسباجيتي شهية بصلصة طماطم منزلية متبلة بالثوم والريحان", img: "https://www.themealdb.com/images/media/meals/5fu4ew1760524857.jpg" },
  { id: 116, category: "بيتزا ومقبلات", name: "فطيرة مكرونة بالجبنة مخبوزة", price: 90, desc: "مكرونة مخبوزة بالفرن مغطاة بطبقة جبنة شيدر ذهبية", img: "https://www.themealdb.com/images/media/meals/kpiu4t1782242131.jpg" },
  { id: 117, category: "بيتزا ومقبلات", name: "سلطة بطاطس كلاسيك كريمية", price: 40, desc: "مكعبات بطاطس مسلوقة مع دريسينج كريمي وبقدونس ومستردة", img: "https://www.themealdb.com/images/media/meals/5q88l31784664151.jpg" },
  { id: 118, category: "بيتزا ومقبلات", name: "سلطة شوبسكا بالجبن الأبيض", price: 45, desc: "خيار وطماطم وفلفل ألوان مع طبقة جبنة بيضاء مبشورة", img: "https://www.themealdb.com/images/media/meals/bqx8mc1782684286.jpg" },
  { id: 119, category: "بيتزا ومقبلات", name: "كلاسيك كرسبي باذنجان مقرمش", price: 55, desc: "شرائح باذنجان مقرمشة بصوص حلو وحامض وسمسم محمص", img: "https://www.themealdb.com/images/media/meals/c7lzrl1683208757.jpg" },
  { id: 120, category: "بيتزا ومقبلات", name: "تارت جبنة كريمي مخبوز", price: 65, desc: "تارت هش محشو جبنة كريمية غنية بالأعشاب الطازجة", img: "https://www.themealdb.com/images/media/meals/wurrux1468416624.jpg" },

  // ================= 5. موهيتو ومنعشات (30) =================
  { id: 121, category: "موهيتو ومنعشات", name: "موهيتو ليمون ونعناع كلاسيك", price: 45, desc: "ليمون أخضر طازج مع أوراق نعناع فريش وصودا وثلج مجروش", img: "https://www.thecocktaildb.com/images/media/drink/metwgh1606770327.jpg" },
  { id: 122, category: "موهيتو ومنعشات", name: "موهيتو مانجو استوائي مثلج", price: 55, desc: "بيوريه مانجو طبيعي مع ليمون ونعناع وصودا فوارة منعشة", img: "https://www.thecocktaildb.com/images/media/drink/wfqmgm1630406820.jpg" },
  { id: 123, category: "موهيتو ومنعشات", name: "موهيتو توت أزرق بلوبيري", price: 55, desc: "سيرب توت أزرق طبيعي مع شرائح ليمون ونعناع وثلج", img: "https://www.thecocktaildb.com/images/media/drink/07iep51598719977.jpg" },
  { id: 124, category: "موهيتو ومنعشات", name: "موهيتو إكسترا منت منعش", price: 50, desc: "جرعة مضاعفة من النعناع الطازج والليمون والصودا المثلجة", img: "https://www.thecocktaildb.com/images/media/drink/vwxrsw1478251483.jpg" },
  { id: 125, category: "موهيتو ومنعشات", name: "ليموناضة فراولة وردية", price: 50, desc: "فراولة فريش مخفوقة مع عصير ليمون وصودا باردة", img: "https://www.thecocktaildb.com/images/media/drink/spvvxp1468924425.jpg" },
  { id: 126, category: "موهيتو ومنعشات", name: "لايميد ليمون أخضر فوار", price: 40, desc: "عصير ليمون أخضر منعش مع سكر خفيف ومياه فوارة مثلجة", img: "https://www.thecocktaildb.com/images/media/drink/5jdp5r1487603680.jpg" },
  { id: 127, category: "موهيتو ومنعشات", name: "أورانجيد برتقال فوار طبيعي", price: 45, desc: "برتقال معصور طازج مع لمسة صودا وثلج مجروش", img: "https://www.thecocktaildb.com/images/media/drink/ytsxxw1441167732.jpg" },
  { id: 128, category: "موهيتو ومنعشات", name: "موهيتو بورا بورا استوائي", price: 55, desc: "مزيج أناناس وباشن فروت ورمان مع ثلج منعش", img: "https://www.thecocktaildb.com/images/media/drink/xwuqvw1473201811.jpg" },
  { id: 129, category: "موهيتو ومنعشات", name: "كولر فواكه صيفي بارد", price: 50, desc: "مزيج فواكه طبيعية مع صودا باردة وأوراق نعناع", img: "https://www.thecocktaildb.com/images/media/drink/i3tfn31484430499.jpg" },
  { id: 130, category: "موهيتو ومنعشات", name: "بنش كرانبيري توت بري", price: 55, desc: "عصير توت بري حامض حلو مع صودا وشرائح ليمون", img: "https://www.thecocktaildb.com/images/media/drink/mzgaqu1504389248.jpg" },
  { id: 131, category: "موهيتو ومنعشات", name: "موهيتو أفتر جلو برتقال ورمان", price: 50, desc: "طبقات برتقال وأناناس ورمان متدرجة الألوان ومنعشة", img: "https://www.thecocktaildb.com/images/media/drink/vuquyv1468876052.jpg" },
  { id: 132, category: "موهيتو ومنعشات", name: "ألوها فروت بنش استوائي", price: 55, desc: "كوكتيل أناناس وجوافة وبرتقال مع صودا وثلج مجروش", img: "https://www.thecocktaildb.com/images/media/drink/wsyvrt1468876267.jpg" },
  { id: 133, category: "موهيتو ومنعشات", name: "موهيتو إيبانيما بالزنجبيل والليمون", price: 50, desc: "ليمون أخضر مهروس مع سكر بني وجينجر إيل مثلج", img: "https://www.thecocktaildb.com/images/media/drink/yswuwp1469090992.jpg" },
  { id: 134, category: "موهيتو ومنعشات", name: "موهيتو خوخ بالتوابل الخفيفة", price: 55, desc: "خوخ طبيعي مع صودا ولمسة قرفة ونعناع طازج", img: "https://www.thecocktaildb.com/images/media/drink/qxvypq1468924331.jpg" },
  { id: 135, category: "موهيتو ومنعشات", name: "فراولة شيفرز مثلجة", price: 50, desc: "ميكس فراولة طازجة مع ليمون ومياه فوارة مثلجة", img: "https://www.thecocktaildb.com/images/media/drink/9h1vvt1487603404.jpg" },
  { id: 136, category: "موهيتو ومنعشات", name: "موهيتو أبيليو برتقال وجريب فروت", price: 50, desc: "حمضيات منعشة مع أوراق نعناع وثلج مجروش", img: "https://www.thecocktaildb.com/images/media/drink/uptxtv1468876415.jpg" },
  { id: 137, category: "موهيتو ومنعشات", name: "أليس كوكتيل بينك كريمي", price: 55, desc: "مشروب صيفي وردي ناعم برمان وكريمة وبرتقال", img: "https://www.thecocktaildb.com/images/media/drink/qyqtpv1468876144.jpg" },
  { id: 138, category: "موهيتو ومنعشات", name: "ليموناضة زنجبيل إفريقية منعشة", price: 45, desc: "زنجبيل طازج مع عصير ليمون ومياه فوارة باردة", img: "https://www.thecocktaildb.com/images/media/drink/eirmo71487603745.jpg" },
  { id: 139, category: "موهيتو ومنعشات", name: "كولر زبادي ونعناع بارد", price: 45, desc: "مشروب لبن منعش بالنعناع والثلج مثالي مع المشويات", img: "https://www.thecocktaildb.com/images/media/drink/trttrv1441254466.jpg" },
  { id: 140, category: "موهيتو ومنعشات", name: "موهيتو نعناع كريستال مونمنت", price: 50, desc: "شراب نعناع بارد مع كريمة خفيفة وصودا منعشة", img: "https://www.thecocktaildb.com/images/media/drink/znald61487604035.jpg" },
  { id: 141, category: "موهيتو ومنعشات", name: "بنش البرتقال والتوت الفوار", price: 55, desc: "مزيج حيوي من عصير البرتقال والتوت الأحمر والثلج", img: "https://www.thecocktaildb.com/images/media/drink/lfeoe41504888925.jpg" },
  { id: 142, category: "موهيتو ومنعشات", name: "موهيتو ريل سبليتر ليمون وزنجبيل", price: 50, desc: "كوكتيل فوار بارد بنكهة التفاح والليمون والزنجبيل", img: "https://www.thecocktaildb.com/images/media/drink/stsuqq1441207660.jpg" },
  { id: 143, category: "موهيتو ومنعشات", name: "بلو سكاي موهيتو أزرق", price: 55, desc: "موهيتو أزرق صيفي منعش بنكهة التوت الأزرق والليمون", img: "https://www.thecocktaildb.com/images/media/drink/jylbrq1582580066.jpg" },
  { id: 144, category: "موهيتو ومنعشات", name: "موهيتو زنجر حار ومنعش", price: 50, desc: "مشروب فوار بالليمون الأخضر والزنجبيل والنعناع الطازج", img: "https://www.thecocktaildb.com/images/media/drink/iixv4l1485620014.jpg" },
  { id: 145, category: "موهيتو ومنعشات", name: "فروت فليب فلوب ميكس فواكه", price: 50, desc: "ميكس عصائر طبيعية مع ثلج مجروش ونعناع أخضر", img: "https://www.thecocktaildb.com/images/media/drink/nfdx6p1484430633.jpg" },
  { id: 146, category: "موهيتو ومنعشات", name: "لاسي مالح بالنعناع والكمون", price: 40, desc: "مشروب زبادي بارد بالتوابل الخفيفة والنعناع الفريش", img: "https://www.thecocktaildb.com/images/media/drink/m1suzm1487603970.jpg" },
  { id: 147, category: "موهيتو ومنعشات", name: "لاسي رايتا بارد بالخيار والنعناع", price: 42, desc: "مشروب لبن طبيعي مبرد مثالي بعد وجبات الفحم", img: "https://www.thecocktaildb.com/images/media/drink/s4x0qj1487603933.jpg" },
  { id: 148, category: "موهيتو ومنعشات", name: "فيتامين لايت برتقال وجزر", price: 45, desc: "مشروب طاقة طبيعي بالبرتقال والجزر والليمون الطازج", img: "https://www.thecocktaildb.com/images/media/drink/xsqsxw1441553580.jpg" },
  { id: 149, category: "موهيتو ومنعشات", name: "موهيتو زوكسل توت وحمضيات", price: 55, desc: "صودا منعشة بالتوت الأحمر وعصير الليمون والنعناع", img: "https://www.thecocktaildb.com/images/media/drink/ft8ed01485620930.jpg" },
  { id: 150, category: "موهيتو ومنعشات", name: "طماطم تانج بالليمون والفلفل", price: 38, desc: "عصير طماطم طازج متبل بالليمون ورشة فلفل وملح بحري", img: "https://www.thecocktaildb.com/images/media/drink/869qr81487603278.jpg" },

  // ================= 6. عصائر وسموذي (30) =================
  { id: 151, category: "عصائر وسموذي", name: "سموذي مانجو وبرتقال فريش", price: 55, desc: "مانجو طبيعي مخفوق مع برتقال طازج وثلج مجروش", img: "https://www.thecocktaildb.com/images/media/drink/vdp2do1487603520.jpg" },
  { id: 152, category: "عصائر وسموذي", name: "سموذي تفاح وتوت طبيعي", price: 60, desc: "تفاح طازج مع توت مشكل وزبادي وعسل نحل", img: "https://www.thecocktaildb.com/images/media/drink/xwqvur1468876473.jpg" },
  { id: 153, category: "عصائر وسموذي", name: "سموذي موز وكنتالوب كريمي", price: 50, desc: "موز ناضج مع كنتالوب طازج وحليب بارد", img: "https://www.thecocktaildb.com/images/media/drink/uqxqsy1468876703.jpg" },
  { id: 154, category: "عصائر وسموذي", name: "سموذي كيوي وبابايا استوائي", price: 60, desc: "كيوي طازج مع بابايا حلوة وثلج ناعم منعش", img: "https://www.thecocktaildb.com/images/media/drink/jogv4w1487603571.jpg" },
  { id: 155, category: "عصائر وسموذي", name: "سموذي أناناس وجينجر طبيعي", price: 55, desc: "أناناس ذهبي مخفوق مع لمسة زنجبيل وليمون", img: "https://www.thecocktaildb.com/images/media/drink/eg9i1d1487603469.jpg" },
  { id: 156, category: "عصائر وسموذي", name: "سموذي عنب وليمون وأناناس", price: 55, desc: "مزيج طبيعي غني بالفيتامينات من العنب والأناناس والليمون", img: "https://www.thecocktaildb.com/images/media/drink/54z5h71487603583.jpg" },
  { id: 157, category: "عصائر وسموذي", name: "سموذي عسل وزنجبيل للمناعة", price: 50, desc: "برتقال مع زنجبيل وعسل نحل طبيعي دافئ أو بارد", img: "https://www.thecocktaildb.com/images/media/drink/7j1z2e1487603414.jpg" },
  { id: 158, category: "عصائر وسموذي", name: "لاسي مانجو هندي بالزبادي", price: 55, desc: "مانجو طازج مخفوق مع زبادي كريمي وعسل نحل", img: "https://www.thecocktaildb.com/images/media/drink/1bw6sd1487603816.jpg" },
  { id: 159, category: "عصائر وسموذي", name: "لاسي حلو بالفانيليا والهيل", price: 45, desc: "زبادي بارد مخفوق مع سكر ناعم ورشة هيل", img: "https://www.thecocktaildb.com/images/media/drink/9jeifz1487603885.jpg" },
  { id: 160, category: "عصائر وسموذي", name: "لاسي هندي كلاسيك باللبن", price: 42, desc: "مشروب زبادي تقليدي ناعم ومثلج", img: "https://www.thecocktaildb.com/images/media/drink/iq6scx1487603980.jpg" },
  { id: 161, category: "عصائر وسموذي", name: "ميلك شيك موز بالحليب والفانيليا", price: 55, desc: "موز فريش مخفوق مع آيس كريم فانيليا وحليب بارد", img: "https://www.thecocktaildb.com/images/media/drink/rtwwsx1472720307.jpg" },
  { id: 162, category: "عصائر وسموذي", name: "ميلك شيك موز وفراولة", price: 60, desc: "فراولة بلدي وموز مع حليب وآيس كريم ناعم", img: "https://www.thecocktaildb.com/images/media/drink/vqquwx1472720634.jpg" },
  { id: 163, category: "عصائر وسموذي", name: "دايكيري فراولة وموز مثلج", price: 60, desc: "كوكتيل مثلج كثيف من الفراولة والموز وعصير الليمون", img: "https://www.thecocktaildb.com/images/media/drink/uvypss1472720581.jpg" },
  { id: 164, category: "عصائر وسموذي", name: "ميلك شيك فواكه مشكلة", price: 58, desc: "تشكيلة فواكه طبيعية مخفوقة بالحليب والآيس كريم", img: "https://www.thecocktaildb.com/images/media/drink/q0fg2m1484430704.jpg" },
  { id: 165, category: "عصائر وسموذي", name: "عصير تفاح وجزر طبيعي", price: 45, desc: "تفاح طازج وجزر حلو معصور طبيعي 100%", img: "https://www.thecocktaildb.com/images/media/drink/syusvw1468876634.jpg" },
  { id: 166, category: "عصائر وسموذي", name: "ميلك شيك شوكولاتة وموز", price: 65, desc: "موز طازج مع كاكاو فاخر وآيس كريم شوكولاتة", img: "https://www.thecocktaildb.com/images/media/drink/tyvpxt1468875212.jpg" },
  { id: 167, category: "عصائر وسموذي", name: "ميلك شيك بلاك فورست شوكولاتة وكرز", price: 70, desc: "شوكولاتة غنية مع كرز أحمر وكريمة مخفوقة", img: "https://www.thecocktaildb.com/images/media/drink/xxtxsu1472720505.jpg" },
  { id: 168, category: "عصائر وسموذي", name: "ميلك شيك كراميل ومكسرات", price: 70, desc: "فانيليا وكراميل دافئ مخفوق مع آيس كريم وبندق", img: "https://www.thecocktaildb.com/images/media/drink/861tzm1504784164.jpg" },
  { id: 169, category: "عصائر وسموذي", name: "ميلك شيك فانيليا وكريمة بيضاء", price: 55, desc: "فانيليا فرنسية ناعمة مع حليب مثلج وكريمة", img: "https://www.thecocktaildb.com/images/media/drink/uppqty1472720165.jpg" },
  { id: 170, category: "عصائر وسموذي", name: "ميلك شيك إسكيمو شوكولاتة مثلج", price: 65, desc: "آيس كريم شوكولاتة وفانيليا مخفوق ناعم جداً", img: "https://www.thecocktaildb.com/images/media/drink/wywrtw1472720227.jpg" },
  { id: 171, category: "عصائر وسموذي", name: "ميلك شيك باتر كراميل ذهبي", price: 65, desc: "نكهة التوفي والزبدة المكرملة مع حليب وآيس كريم", img: "https://www.thecocktaildb.com/images/media/drink/1xhjk91504783763.jpg" },
  { id: 172, category: "عصائر وسموذي", name: "سموذي موز بالعسل والمكسرات", price: 55, desc: "موز فريش وحليب وعسل نحل طبيعي مع رشة قرفة", img: "https://www.thecocktaildb.com/images/media/drink/sxpcj71487603345.jpg" },
  { id: 173, category: "عصائر وسموذي", name: "ميلك شيك شوكولاتة وجوز هند", price: 68, desc: "شوكولاتة داكنة مخفوقة مع حليب جوز الهند والثلج", img: "https://www.thecocktaildb.com/images/media/drink/rvwrvv1468877323.jpg" },
  { id: 174, category: "عصائر وسموذي", name: "شيك توفي حلو بالكريمة", price: 65, desc: "حلوى التوفي والكراميل مخفوقة مع كريمة وآيس كريم", img: "https://www.thecocktaildb.com/images/media/drink/j6rq6h1503563821.jpg" },
  { id: 175, category: "عصائر وسموذي", name: "ميلك شيك بندق محمص وكريمة", price: 72, desc: "بندق محمص ناعم مع شوكولاتة بيضاء وحليب مثلج", img: "https://www.thecocktaildb.com/images/media/drink/xspupx1441248014.jpg" },
  { id: 176, category: "عصائر وسموذي", name: "شيك إيج كريم فانيليا وشوكولاتة", price: 52, desc: "مشروب كلاسيكي كريمي بالفانيليا وصوص الشوكولاتة", img: "https://www.thecocktaildb.com/images/media/drink/mvis731484430445.jpg" },
  { id: 177, category: "عصائر وسموذي", name: "سموذي شوكولاتة بارد سميك", price: 62, desc: "شوكولاتة طبيعية مخفوقة بالثلج والحليب كامل الدسم", img: "https://www.thecocktaildb.com/images/media/drink/q7w4xu1487603180.jpg" },
  { id: 178, category: "عصائر وسموذي", name: "شيك موكا وقهوة باردة بالكريمة", price: 65, desc: "إسبريسو مثلج مخفوق مع شوكولاتة وآيس كريم فانيليا", img: "https://www.thecocktaildb.com/images/media/drink/wxuqvr1472720408.jpg" },
  { id: 179, category: "عصائر وسموذي", name: "ميلك شيك كراميل وموكا جامايكي", price: 68, desc: "قهوة باردة مع صوص كراميل وآيس كريم فانيليا", img: "https://www.thecocktaildb.com/images/media/drink/urpvvv1441249549.jpg" },
  { id: 180, category: "عصائر وسموذي", name: "شيك كريمي سويت فانيليا وبسكويت", price: 62, desc: "بسكويت ناعم مخفوق مع آيس كريم فانيليا وحليب بارد", img: "https://www.thecocktaildb.com/images/media/drink/qxrvqw1472718959.jpg" },

  // ================= 7. غازية وساخنة (30) =================
  { id: 181, category: "غازية وساخنة", name: "كولا كلاسيك مثلجة بالليمون", price: 22, desc: "كولا غازية باردة مع ثلج مجروش وشريحة ليمون", img: "https://www.thecocktaildb.com/images/media/drink/yrtxxp1472719367.jpg" },
  { id: 182, category: "غازية وساخنة", name: "سيتروس كولا بالحمضيات والثلج", price: 28, desc: "كولا غازية منعشة بنكهة الليمون والبرتقال الطبيعي", img: "https://www.thecocktaildb.com/images/media/drink/uyrvut1479473214.jpg" },
  { id: 183, category: "غازية وساخنة", name: "كولا فلوت بآيس كريم الفانيليا", price: 45, desc: "كولا مثلجة تعلوها بولة آيس كريم فانيليا كريمية", img: "https://www.thecocktaildb.com/images/media/drink/xspxyr1472719185.jpg" },
  { id: 184, category: "غازية وساخنة", name: "روت بير صودا كلاسيك باردة", price: 32, desc: "مشروب غازي منعش بنكهة الأعشاب والفانيليا", img: "https://www.thecocktaildb.com/images/media/drink/rsxuyr1472719526.jpg" },
  { id: 185, category: "غازية وساخنة", name: "صودا زامبير فوارة مثلجة", price: 30, desc: "مشروب غازي خفيف وبارد يقدم مع مكعبات ثلج", img: "https://www.thecocktaildb.com/images/media/drink/bje5401485619578.jpg" },
  { id: 186, category: "غازية وساخنة", name: "دارك وود صودا بالتوت الداكن", price: 35, desc: "مشروب فوار بارد بنكهة الكرز والتوت الداكن", img: "https://www.thecocktaildb.com/images/media/drink/sxxsyq1472719303.jpg" },
  { id: 187, category: "غازية وساخنة", name: "آيس كوفي كلاسيك بالحليب", price: 45, desc: "قهوة باردة مخفوقة مع حليب مثلج ومكعبات ثلج", img: "https://www.thecocktaildb.com/images/media/drink/ytprxy1454513855.jpg" },
  { id: 188, category: "غازية وساخنة", name: "فرابيه يوناني مثلج برغوة غنية", price: 48, desc: "قهوة فرابيه مثلجة مخفوقة جيداً برغوة كريمية ناعمة", img: "https://www.thecocktaildb.com/images/media/drink/vqwryq1441245927.jpg" },
  { id: 189, category: "غازية وساخنة", name: "آيس كوفي تايلاندي مركز", price: 50, desc: "قهوة مثلجة على الطريقة التايلاندية مع حليب مكثف", img: "https://www.thecocktaildb.com/images/media/drink/rqpypv1441245650.jpg" },
  { id: 190, category: "غازية وساخنة", name: "آيس تي تايلاندي بالحليب", price: 42, desc: "شاي مثلج غني بالحليب المكثف والهيل المنعش", img: "https://www.thecocktaildb.com/images/media/drink/trvwpu1441245568.jpg" },
  { id: 191, category: "غازية وساخنة", name: "شاي كرك ماسالا هندي بالهيل", price: 32, desc: "شاي ساخن مغلي مع حليب وهيل وقرفة وزنجبيل", img: "https://www.thecocktaildb.com/images/media/drink/uyrpww1441246384.jpg" },
  { id: 192, category: "غازية وساخنة", name: "شاي كشميري بالكشمش الأسود", price: 28, desc: "شاي ساخن عطري بنكهة التوت الأسود الطبيعي", img: "https://www.thecocktaildb.com/images/media/drink/xrsrpr1441247464.jpg" },
  { id: 193, category: "غازية وساخنة", name: "قهوة تايلاندية ساخنة بالهيل", price: 38, desc: "قهوة ساخنة مركزة مع حليب مبخر ولمسة هيل", img: "https://www.thecocktaildb.com/images/media/drink/wquwxs1441247025.jpg" },
  { id: 194, category: "غازية وساخنة", name: "قهوة ميليا بالعسل والكاكاو", price: 42, desc: "قهوة عربية ناعمة محلاة بالعسل الطبيعي والكاكاو", img: "https://www.thecocktaildb.com/images/media/drink/xwtptq1441247579.jpg" },
  { id: 195, category: "غازية وساخنة", name: "موكا بيري ساخنة بالتوت والشوكولاتة", price: 52, desc: "إسبريسو ساخن مع شوكولاتة ذائبة ولمسة توت", img: "https://www.thecocktaildb.com/images/media/drink/vtwyyx1441246448.jpg" },
  { id: 196, category: "غازية وساخنة", name: "هوت شوكليت كاستيليان سميك", price: 50, desc: "شوكولاتة ساخنة كثيفة وغنية على الطريقة الإسبانية", img: "https://www.thecocktaildb.com/images/media/drink/3nbu4a1487603196.jpg" },
  { id: 197, category: "غازية وساخنة", name: "هوت شوكليت إسباني بالكريمة", price: 52, desc: "شوكولاتة داكنة ساخنة ناعمة مع رشة قرفة", img: "https://www.thecocktaildb.com/images/media/drink/pra8vt1487603054.jpg" },
  { id: 198, category: "غازية وساخنة", name: "هوت شوكليت بقشر البرتقال", price: 55, desc: "شوكولاتة ساخنة فاخرة بنكهة البرتقال العطرية", img: "https://www.thecocktaildb.com/images/media/drink/hdzwrh1487603131.jpg" },
  { id: 199, category: "غازية وساخنة", name: "هوت شوكليت كلاسيك بالحليب", price: 45, desc: "كاكاو فاخر مخفوق مع حليب كامل الدسم دافئ", img: "https://www.thecocktaildb.com/images/media/drink/0lrmjp1487603166.jpg" },
  { id: 200, category: "غازية وساخنة", name: "هوت كاكاو سريع كريمي", price: 40, desc: "مشروب كاكاو ساخن خفيف ومحلى بشكل متوازن", img: "https://www.thecocktaildb.com/images/media/drink/8y4x5f1487603151.jpg" },
  { id: 201, category: "غازية وساخنة", name: "شوكولاتة ساخنة بالمارشميلو", price: 48, desc: "شوكولاتة حليب ساخنة غنية ولذيذة لمحبي الدفء", img: "https://www.thecocktaildb.com/images/media/drink/xcu6nb1487603142.jpg" },
  { id: 202, category: "غازية وساخنة", name: "مشروب شوكولاتة فادج ساخن", price: 50, desc: "شوكولاتة مركزة بقوام كريمي ناعم وطعم غني", img: "https://www.thecocktaildb.com/images/media/drink/u6jrdf1487603173.jpg" },
  { id: 203, category: "غازية وساخنة", name: "شوكولاتة ساخنة داكنة إضافية", price: 52, desc: "كاكاو داكن أصلي محضر بالحليب الساخن", img: "https://www.thecocktaildb.com/images/media/drink/jbqrhv1487603186.jpg" },
  { id: 204, category: "غازية وساخنة", name: "كافيه سافوي بالكريمة", price: 48, desc: "قهوة ساخنة مميزة تعلوها طبقة كريمة ناعمة", img: "https://www.thecocktaildb.com/images/media/drink/vqwptt1441247711.jpg" },
  { id: 205, category: "غازية وساخنة", name: "قهوة دانبوكا سودانية محمصة", price: 35, desc: "قهوة قوية ومميزة محمصة ببهارات دافئة", img: "https://www.thecocktaildb.com/images/media/drink/vurrxr1441246074.jpg" },
  { id: 206, category: "غازية وساخنة", name: "قهوة سويدية ساخنة ناعمة", price: 35, desc: "قهوة فلتر دافئة متوازنة الطعم والرائحة", img: "https://www.thecocktaildb.com/images/media/drink/ywtrvt1441246783.jpg" },
  { id: 207, category: "غازية وساخنة", name: "قهوة تالوس يونانية بالرغوة", price: 38, desc: "قهوة ساخنة بوش كثيف وطعم غني محمصة بعناية", img: "https://www.thecocktaildb.com/images/media/drink/rswqpy1441246518.jpg" },
  { id: 208, category: "غازية وساخنة", name: "آيس كوفي فيليب بالكريمة", price: 48, desc: "قهوة باردة مع حليب مكثف وثلج مجروش", img: "https://www.thecocktaildb.com/images/media/drink/sxtxrp1454514223.jpg" },
  { id: 209, category: "غازية وساخنة", name: "شاي أعشاب دافئ بالليمون والعسل", price: 30, desc: "مزيج أعشاب طبيعية مهدئة مع عسل نحل وليمون", img: "https://www.thecocktaildb.com/images/media/drink/rrstxv1441246184.jpg" },
  { id: 210, category: "غازية وساخنة", name: "شاي ما بعد الظهر كلاسيك", price: 25, desc: "كوب شاي أسود فاخر مظبوط على الطريقة الأصلية", img: "https://www.thecocktaildb.com/images/media/drink/vyrurp1472667777.jpg" },
];

export function getFoodFallbackImage(category) {
  const cat = String(category || '');
  let emoji = '🍽️';
  let bg1 = '#FFF1E8';
  let bg2 = '#FDE3D1';
  if (cat.includes('برجر')) { emoji = '🍔'; bg1 = '#FFF0E6'; bg2 = '#FCD9C2'; }
  else if (cat.includes('دجاج')) { emoji = '🍗'; bg1 = '#FFF6E5'; bg2 = '#FDE3B3'; }
  else if (cat.includes('وجبات') || cat.includes('جريل') || cat.includes('مشويات')) { emoji = '🥩'; bg1 = '#FCECE8'; bg2 = '#F6C9BF'; }
  else if (cat.includes('بيتزا')) { emoji = '🍕'; bg1 = '#FFF4E6'; bg2 = '#FAD7B8'; }
  else if (cat.includes('موهيتو')) { emoji = '🍹'; bg1 = '#ECFAF2'; bg2 = '#C9F0DA'; }
  else if (cat.includes('عصائر')) { emoji = '🥤'; bg1 = '#FFF1EE'; bg2 = '#FCD2C7'; }
  else if (cat.includes('غازية') || cat.includes('ساخنة')) { emoji = '☕'; bg1 = '#F5EFEA'; bg2 = '#E6D6C8'; }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bg1}"/><stop offset="100%" stop-color="${bg2}"/></linearGradient></defs><rect width="400" height="260" fill="url(#g)"/><circle cx="200" cy="120" r="56" fill="#FFFFFF" fill-opacity="0.72"/><text x="200" y="139" text-anchor="middle" font-size="56">${emoji}</text><text x="200" y="212" text-anchor="middle" font-family="Tajawal, Arial, sans-serif" font-size="18" font-weight="700" fill="#8F1D0E">مطعم أبو كيان</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function mergeMenuCatalog(baseItems, firestoreItems, hiddenIds) {
  const hiddenSet = hiddenIds instanceof Set ? hiddenIds : new Set();
  const baseIdSet = new Set(baseItems.map((i) => String(i.id)));
  const overrideById = new Map();
  const addedItems = [];

  for (const item of firestoreItems || []) {
    const idStr = String(item.id);
    if (baseIdSet.has(idStr)) {
      overrideById.set(idStr, { ...item, id: idStr, isOverridden: true, isCustom: false });
    } else {
      addedItems.push({ ...item, id: idStr, isCustom: true, isOverridden: false });
    }
  }

  const mergedBase = [];
  for (const base of baseItems) {
    const idStr = String(base.id);
    if (hiddenSet.has(idStr)) continue;
    if (overrideById.has(idStr)) {
      mergedBase.push(overrideById.get(idStr));
    } else {
      mergedBase.push({ ...base, id: idStr, isCustom: false, isOverridden: false });
    }
  }

  return [...addedItems, ...mergedBase];
}
