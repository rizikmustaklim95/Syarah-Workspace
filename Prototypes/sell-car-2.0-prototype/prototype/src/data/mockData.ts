export interface Trim {
  id: number;
  name: string;
}

export interface ModelYear {
  year: number;
  trims: Trim[];
}

export interface Model {
  id: number;
  name: string;
  name_en: string;
  years: ModelYear[];
}

export interface Brand {
  id: number;
  name: string;
  name_en: string;
  logo: string;
  models: Model[];
}

export interface OdometerRange {
  id: number;
  name: string;
  name_en: string;
}

export interface City {
  id: number;
  name: string;
  name_en: string;
}

export interface TargetCar {
  id: number;
  name: string;
  name_en: string;
  price: number;
  image: string;
  brand: string;
  brand_en: string;
  year: number;
}

export const MOCK_BRANDS: Brand[] = [
  {
    id: 1,
    name: "تويوتا",
    name_en: "Toyota",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Toyota.svg/200px-Toyota.svg.png",
    models: [
      {
        id: 101,
        name: "كامري",
        name_en: "Camry",
        years: [
          { year: 2024, trims: [{ id: 1, name: "SE" }, { id: 2, name: "LE" }, { id: 3, name: "XLE" }, { id: 4, name: "XSE" }] },
          { year: 2023, trims: [{ id: 1, name: "SE" }, { id: 2, name: "LE" }, { id: 3, name: "XLE" }] },
          { year: 2022, trims: [{ id: 1, name: "SE" }, { id: 2, name: "LE" }, { id: 3, name: "XLE" }] },
          { year: 2021, trims: [{ id: 1, name: "SE" }, { id: 2, name: "LE" }] },
        ],
      },
      {
        id: 102,
        name: "كورولا",
        name_en: "Corolla",
        years: [
          { year: 2024, trims: [{ id: 5, name: "S" }, { id: 6, name: "SE" }, { id: 7, name: "XSE" }] },
          { year: 2023, trims: [{ id: 5, name: "S" }, { id: 6, name: "SE" }] },
          { year: 2022, trims: [{ id: 5, name: "S" }, { id: 6, name: "SE" }] },
        ],
      },
      {
        id: 103,
        name: "راف فور",
        name_en: "RAV4",
        years: [
          { year: 2024, trims: [{ id: 8, name: "LE" }, { id: 9, name: "XLE" }, { id: 10, name: "Limited" }] },
          { year: 2023, trims: [{ id: 8, name: "LE" }, { id: 9, name: "XLE" }] },
          { year: 2022, trims: [{ id: 8, name: "LE" }, { id: 9, name: "XLE" }] },
        ],
      },
      {
        id: 104,
        name: "لاند كروزر",
        name_en: "Land Cruiser",
        years: [
          { year: 2024, trims: [{ id: 11, name: "GXR" }, { id: 12, name: "VXR" }] },
          { year: 2023, trims: [{ id: 11, name: "GXR" }, { id: 12, name: "VXR" }] },
        ],
      },
    ],
  },
  {
    id: 2,
    name: "هيونداي",
    name_en: "Hyundai",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Hyundai_Motor_Company_logo.svg/200px-Hyundai_Motor_Company_logo.svg.png",
    models: [
      {
        id: 201,
        name: "سوناتا",
        name_en: "Sonata",
        years: [
          { year: 2024, trims: [{ id: 13, name: "SE" }, { id: 14, name: "SEL" }, { id: 15, name: "Limited" }] },
          { year: 2023, trims: [{ id: 13, name: "SE" }, { id: 14, name: "SEL" }] },
          { year: 2022, trims: [{ id: 13, name: "SE" }, { id: 14, name: "SEL" }] },
        ],
      },
      {
        id: 202,
        name: "توسان",
        name_en: "Tucson",
        years: [
          { year: 2024, trims: [{ id: 16, name: "SE" }, { id: 17, name: "SEL" }, { id: 18, name: "Limited" }] },
          { year: 2023, trims: [{ id: 16, name: "SE" }, { id: 17, name: "SEL" }] },
        ],
      },
      {
        id: 203,
        name: "أكسنت",
        name_en: "Accent",
        years: [
          { year: 2024, trims: [{ id: 19, name: "SE" }, { id: 20, name: "SEL" }] },
          { year: 2023, trims: [{ id: 19, name: "SE" }, { id: 20, name: "SEL" }] },
        ],
      },
    ],
  },
  {
    id: 3,
    name: "كيا",
    name_en: "Kia",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Kia-logo.png/200px-Kia-logo.png",
    models: [
      {
        id: 301,
        name: "K5",
        name_en: "K5",
        years: [
          { year: 2024, trims: [{ id: 21, name: "LX" }, { id: 22, name: "LXS" }, { id: 23, name: "GT-Line" }] },
          { year: 2023, trims: [{ id: 21, name: "LX" }, { id: 22, name: "LXS" }] },
        ],
      },
      {
        id: 302,
        name: "سبورتاج",
        name_en: "Sportage",
        years: [
          { year: 2024, trims: [{ id: 24, name: "LX" }, { id: 25, name: "EX" }, { id: 26, name: "SX" }] },
          { year: 2023, trims: [{ id: 24, name: "LX" }, { id: 25, name: "EX" }] },
        ],
      },
      {
        id: 303,
        name: "سيلتوس",
        name_en: "Seltos",
        years: [
          { year: 2024, trims: [{ id: 27, name: "LX" }, { id: 28, name: "S" }, { id: 29, name: "EX" }] },
          { year: 2023, trims: [{ id: 27, name: "LX" }, { id: 28, name: "S" }] },
        ],
      },
    ],
  },
  {
    id: 4,
    name: "نيسان",
    name_en: "Nissan",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Nissan_logo_2020.svg/200px-Nissan_logo_2020.svg.png",
    models: [
      {
        id: 401,
        name: "ألتيما",
        name_en: "Altima",
        years: [
          { year: 2024, trims: [{ id: 30, name: "S" }, { id: 31, name: "SV" }, { id: 32, name: "SR" }] },
          { year: 2023, trims: [{ id: 30, name: "S" }, { id: 31, name: "SV" }] },
          { year: 2022, trims: [{ id: 30, name: "S" }, { id: 31, name: "SV" }] },
        ],
      },
      {
        id: 402,
        name: "باترول",
        name_en: "Patrol",
        years: [
          { year: 2024, trims: [{ id: 33, name: "XE" }, { id: 34, name: "SE" }, { id: 35, name: "LE" }] },
          { year: 2023, trims: [{ id: 33, name: "XE" }, { id: 34, name: "SE" }] },
        ],
      },
      {
        id: 403,
        name: "صني",
        name_en: "Sunny",
        years: [
          { year: 2024, trims: [{ id: 36, name: "S" }, { id: 37, name: "SV" }] },
          { year: 2023, trims: [{ id: 36, name: "S" }, { id: 37, name: "SV" }] },
        ],
      },
    ],
  },
  {
    id: 5,
    name: "هوندا",
    name_en: "Honda",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Honda.svg/200px-Honda.svg.png",
    models: [
      {
        id: 501,
        name: "أكورد",
        name_en: "Accord",
        years: [
          { year: 2024, trims: [{ id: 38, name: "LX" }, { id: 39, name: "Sport" }, { id: 40, name: "EX-L" }] },
          { year: 2023, trims: [{ id: 38, name: "LX" }, { id: 39, name: "Sport" }] },
          { year: 2022, trims: [{ id: 38, name: "LX" }, { id: 39, name: "Sport" }] },
        ],
      },
      {
        id: 502,
        name: "سيفيك",
        name_en: "Civic",
        years: [
          { year: 2024, trims: [{ id: 41, name: "LX" }, { id: 42, name: "Sport" }, { id: 43, name: "Touring" }] },
          { year: 2023, trims: [{ id: 41, name: "LX" }, { id: 42, name: "Sport" }] },
        ],
      },
      {
        id: 503,
        name: "CR-V",
        name_en: "CR-V",
        years: [
          { year: 2024, trims: [{ id: 44, name: "LX" }, { id: 45, name: "EX-L" }, { id: 46, name: "Sport-L" }] },
          { year: 2023, trims: [{ id: 44, name: "LX" }, { id: 45, name: "EX-L" }] },
        ],
      },
    ],
  },
];

export const ODOMETER_RANGES: OdometerRange[] = [
  { id: 1, name: "0 - 10,000 كم", name_en: "0 - 10,000 km" },
  { id: 2, name: "10,001 - 30,000 كم", name_en: "10,001 - 30,000 km" },
  { id: 3, name: "30,001 - 60,000 كم", name_en: "30,001 - 60,000 km" },
  { id: 4, name: "60,001 - 100,000 كم", name_en: "60,001 - 100,000 km" },
  { id: 5, name: "100,001 - 150,000 كم", name_en: "100,001 - 150,000 km" },
  { id: 6, name: "أكثر من 150,000 كم", name_en: "150,000+ km" },
];

export const OWNERSHIP_OPTIONS = [
  { id: 1, name: "مالك أول", name_en: "First Owner" },
  { id: 2, name: "مالك ثاني", name_en: "Second Owner" },
  { id: 3, name: "مالك ثالث أو أكثر", name_en: "Third Owner or More" },
];

export const CITIES: City[] = [
  { id: 1, name: "الرياض", name_en: "Riyadh" },
  { id: 2, name: "جدة", name_en: "Jeddah" },
  { id: 3, name: "الدمام", name_en: "Dammam" },
  { id: 4, name: "مكة المكرمة", name_en: "Makkah" },
  { id: 5, name: "المدينة المنورة", name_en: "Madinah" },
];

export const INSPECTION_LOCATIONS = [
  { id: 1, city: "الرياض", city_en: "Riyadh", name: "فرع الرياض - حي العليا", name_en: "Riyadh Branch - Olaya District", address: "شارع العليا، حي العليا", address_en: "Olaya Street, Olaya District" },
  { id: 2, city: "الرياض", city_en: "Riyadh", name: "فرع الرياض - حي الملقا", name_en: "Riyadh Branch - Malqa District", address: "طريق الأمير محمد بن سلمان", address_en: "Prince Mohammed bin Salman Road" },
  { id: 3, city: "جدة", city_en: "Jeddah", name: "فرع جدة - حي الروضة", name_en: "Jeddah Branch - Rawdah District", address: "شارع التحلية، حي الروضة", address_en: "Tahlia Street, Rawdah District" },
  { id: 4, city: "الدمام", city_en: "Dammam", name: "فرع الدمام - حي الشاطئ", name_en: "Dammam Branch - Shati District", address: "شارع الملك سعود", address_en: "King Saud Street" },
];

export const MOCK_TARGET_CAR: TargetCar = {
  id: 123,
  name: "تويوتا كامري SE 2025",
  name_en: "2025 Toyota Camry SE",
  price: 98500,
  image: "",
  brand: "تويوتا",
  brand_en: "Toyota",
  year: 2025,
};

export const MOCK_CARS_CATALOG: TargetCar[] = [
  MOCK_TARGET_CAR,
  {
    id: 124,
    name: "هيونداي سوناتا SEL 2024",
    name_en: "2024 Hyundai Sonata SEL",
    price: 85000,
    image: "",
    brand: "هيونداي",
    brand_en: "Hyundai",
    year: 2024,
  },
  {
    id: 125,
    name: "كيا K5 GT-Line 2024",
    name_en: "2024 Kia K5 GT-Line",
    price: 92000,
    image: "",
    brand: "كيا",
    brand_en: "Kia",
    year: 2024,
  },
];

export const AVAILABLE_TIMES = [
  { id: 1, name: "09:00 ص", name_en: "9:00 AM" },
  { id: 2, name: "10:00 ص", name_en: "10:00 AM" },
  { id: 3, name: "11:00 ص", name_en: "11:00 AM" },
  { id: 4, name: "12:00 م", name_en: "12:00 PM" },
  { id: 5, name: "01:00 م", name_en: "1:00 PM" },
  { id: 6, name: "02:00 م", name_en: "2:00 PM" },
  { id: 7, name: "03:00 م", name_en: "3:00 PM" },
  { id: 8, name: "04:00 م", name_en: "4:00 PM" },
];

export const FAQ_ITEMS = {
  ar: [
    { q: "كيف تعمل خدمة بيع السيارة؟", a: "أدخل تفاصيل سيارتك واحصل على تقييم فوري. بعد ذلك، حدد موعدًا للفحص في أقرب فرع لنا. بعد الفحص، تحصل على عرض نهائي ويتم تحويل المبلغ خلال 48 ساعة." },
    { q: "كم يستغرق بيع سيارتي؟", a: "العملية بأكملها تستغرق من 2 إلى 3 أيام عمل. تحصل على تقييم فوري، ثم فحص في نفس اليوم أو اليوم التالي، والدفع خلال 48 ساعة من الفحص." },
    { q: "هل يمكنني استبدال سيارتي بسيارة من سيارة؟", a: "نعم! يمكنك استخدام قيمة سيارتك الحالية كدفعة مقدمة لشراء سيارة جديدة من سيارة. سنقوم بحساب الفرق وتسهيل العملية بالكامل." },
    { q: "ما هي المستندات المطلوبة؟", a: "ستحتاج إلى: استمارة السيارة، رخصة القيادة، والهوية الوطنية أو الإقامة. تأكد من أن جميع المستندات سارية المفعول." },
    { q: "هل التقييم ملزم؟", a: "التقييم المبدئي هو تقدير بناءً على المعلومات المقدمة. السعر النهائي يتم تحديده بعد الفحص الفعلي للسيارة. لا يوجد أي التزام من جانبك." },
    { q: "كيف يعمل برنامج الاستبدال (Trade-in)؟", a: "بعد تقييم سيارتك، يمكنك اختيار استخدام قيمتها لشراء سيارة من معرضنا. سنخصم قيمة سيارتك من سعر السيارة الجديدة وتدفع الفرق فقط." },
  ],
  en: [
    { q: "How does the car selling service work?", a: "Enter your car details and get an instant estimate. Then schedule an inspection at our nearest branch. After inspection, you get a final offer and payment within 48 hours." },
    { q: "How long does it take to sell my car?", a: "The entire process takes 2-3 business days. You get an instant estimate, same-day or next-day inspection, and payment within 48 hours of inspection." },
    { q: "Can I trade in my car for a Syarah car?", a: "Yes! You can use your current car's value as a down payment toward a new car from Syarah. We'll calculate the difference and handle the entire process." },
    { q: "What documents are required?", a: "You'll need: vehicle registration (Istimara), driver's license, and national ID or Iqama. Make sure all documents are valid." },
    { q: "Is the estimate binding?", a: "The initial estimate is based on the information provided. The final price is determined after the actual vehicle inspection. There's no obligation on your part." },
    { q: "How does the Trade-in program work?", a: "After your car is valued, you can choose to apply its value toward a car from our inventory. We'll deduct your car's value from the new car's price — you only pay the difference." },
  ],
};
