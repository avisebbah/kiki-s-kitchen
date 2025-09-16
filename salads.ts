import { Salad } from "../types/salad";

export const salads: Salad[] = [

  
  // סלט עשבי תיבול - Herb Salads
  {
    id: 2,
    name: "סלט עשבי תיבול עם רימון",
    description: "שילוב עשבי תיבול טריים עם גרגירי רימון בתיבול לימוני",
    variations: [
      { weight: 270, price: 28, label: "270 גרם" },
      { weight: 500, price: 48, label: "500 גרם" }
    ],
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/cvrUPqDIaMRimskf.jpg", // Updated image
    ingredients: [
      "עלי כוסברה",
      "פטרוזיליה",
      "סלרי",
      "נענע",
      "גרגרי רימון",
      "מיץ לימון טרי",
      "שמן זית",
      "מלח אטלנטי",
      "פלפל שחור"
    ],
    dietary: ["vegetarian", "vegan", "gluten-free"],
    category: "עשבי תיבול"
  },
  
  // סלטי תפו״א וביצים - Potato and Egg Salads
  {
    id: 3,
    name: "סלט תפו״א במיונז",
    description: "תפוחי אדמה עם גזר וביצים בתיבול מיונז עשיר",
    variations: [
      { weight: 270, price: 28, label: "270 גרם" },
      { weight: 500, price: 48, label: "500 גרם" }
    ],
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/DHzmYtThaLRJtOnp.jpg", // Updated image
    ingredients: [
      "תפו״א",
      "גזר",
      "ביצי חופש",
      "מלפפון חמוץ",
      "מיונז",
      "פלפל שחור",
      "מלח אטלנטי"
    ],
    dietary: ["vegetarian"],
    category: "תפו״א וביצים"
  },
  {
    id: 4,
    name: "סלט ביצים",
    description: "סלט ביצים עשיר במיונז ותיבול עדין",
    variations: [
      { weight: 270, price: 28, label: "270 גרם" },
      { weight: 500, price: 48, label: "500 גרם" }
    ],
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/QoVEHTpXJwqgkCIS.jpg", // Updated image
    ingredients: [
      "ביצי חופש",
      "מיונז",
      "מלח אטלנטי",
      "פלפל לבן"
    ],
    dietary: ["vegetarian"],
    category: "תפו״א וביצים"
  },
  
  // סלטי כרוב - Cabbage Salads
  {
    id: 5,
    name: "כרוב לבן קצוץ",
    description: "סלט כרוב לבן רענן בתיבול לימוני",
    variations: [
      { weight: 270, price: 28, label: "270 גרם" },
      { weight: 500, price: 48, label: "500 גרם" }
    ],
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/fRFXGbAOpNcPMRCq.jpg", // Updated image
    ingredients: [
      "כרוב לבן",
      "כוסברה",
      "שמן זית",
      "מיץ לימון טרי",
      "מלח אטלנטי"
    ],
    dietary: ["vegetarian", "vegan", "gluten-free"],
    category: "כרוב"
  },
  {
    id: 6,
    name: "כרוב לבן וגזר במיונז",
    description: "סלט כרוב וגזר בתיבול מיונז עשיר",
    variations: [
      { weight: 270, price: 28, label: "270 גרם" },
      { weight: 500, price: 48, label: "500 גרם" }
    ],
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/jUikNAMkeuxCermb.jpg", // Updated image
    ingredients: [
      "כרוב לבן",
      "גזר",
      "מיונז",
      "מיץ לימון טרי",
      "מלח אטלנטי",
      "פלפל שחור"
    ],
    dietary: ["vegetarian"],
    category: "כרוב"
  },
  {
    id: 7,
    name: "כרוב סגול במיונז",
    description: "סלט כרוב סגול בתיבול מיונז ולימון",
    variations: [
      { weight: 270, price: 28, label: "270 גרם" },
      { weight: 500, price: 48, label: "500 גרם" }
    ],
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/DufHFkQojUtEULDi.jpg", // Updated image
    ingredients: [
      "כרוב סגול",
      "מיונז",
      "מיץ לימון טרי",
      "מלח אטלנטי"
    ],
    dietary: ["vegetarian"],
    category: "כרוב"
  },
  
  // סלטי קטניות וטחינות - Legume and Tahini Salads
  {
    id: 8,
    name: "חומוס",
    description: "חומוס קרמי מגרגרים אורגניים עם טחינה משובחת",
    variations: [
      { weight: 270, price: 28, label: "270 גרם" },
      { weight: 500, price: 48, label: "500 גרם" }
    ],
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/lvKAQcJJMaCJXZpy.png", // Updated image
    ingredients: [
      "גרגרי חומוס אורגני",
      "טחינה הר ברכה",
      "מיץ לימון טרי",
      "שום טרי",
      "מלח אטלנטי"
    ],
    dietary: ["vegetarian", "vegan", "gluten-free"],
    category: "קטניות וטחינות"
  },
  {
    id: 9,
    name: "טחינה",
    description: "טחינה גולמית משובחת בתיבול לימוני",
    variations: [
      { weight: 270, price: 28, label: "270 גרם" },
      { weight: 500, price: 48, label: "500 גרם" }
    ],
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/pwCmKRISIHLRHmiF.jpeg", // Updated image URL
    ingredients: [
      "טחינה הר ברכה",
      "שום טרי",
      "מיץ לימון טרי",
      "מים מינרלים",
      "מלח אטלנטי"
    ],
    dietary: ["vegetarian", "vegan", "gluten-free"],
    category: "קטניות וטחינות"
  },
  
  // סלטי ירקות מבושלים - Cooked Vegetable Salads
  {
    id: 10,
    name: "מטבוחה",
    description: "סלט עגבניות מבושלות בתיבול חריף מסורתי",
    variations: [
      { weight: 270, price: 28, label: "270 גרם" },
      { weight: 500, price: 48, label: "500 גרם" }
    ],
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/etrFfjwBBLnEMUkW.jpeg", // Updated image
    ingredients: [
      "עגבניות שרי תמר",
      "שום טרי",
      "פלפל חריף",
      "שמן זית",
      "מלח אטלנטי"
    ],
    dietary: ["vegetarian", "vegan", "gluten-free", "spicy"],
    category: "ירקות מבושלים"
  },
  {
    id: 11,
    name: "סלט גזר מבושל",
    description: "גזר מבושל בתיבול הריסה ביתית וכוסברה",
    variations: [
      { weight: 270, price: 28, label: "270 גרם" },
      { weight: 500, price: 48, label: "500 גרם" }
    ],
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/VCnwzKyqpxiGrOlA.jpg", // Updated image
    ingredients: [
      "גזר מבושל",
      "הריסה ביתית",
      "שום כתוש",
      "כוסברה",
      "מיץ לימון טרי",
      "שמן זית",
      "מלח אטלנטי",
      "פלפל לבן"
    ],
    dietary: ["vegetarian", "vegan", "gluten-free"],
    category: "ירקות מבושלים"
  },
  {
    id: 12,
    name: "סלט סלק מבושל",
    description: "סלק מבושל בתיבול חומץ ולימון",
    variations: [
      { weight: 270, price: 28, label: "270 גרם" },
      { weight: 500, price: 48, label: "500 גרם" }
    ],
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/osGsEOAxHHbmoSAV.jpeg", // Updated image
    ingredients: [
      "סלק",
      "חומץ",
      "שמן זית",
      "מיץ לימון טרי",
      "מלח אטלנטי",
      "פלפל לבן"
    ],
    dietary: ["vegetarian", "vegan", "gluten-free"],
    category: "ירקות מבושלים"
  },
  
  // סלטי ירקות טריים - Fresh Vegetable Salads
  {
    id: 13,
    name: "סלט סלק טרי",
    description: "סלק טרי מגורד עם גזר ותפוח עץ",
    variations: [
      { weight: 270, price: 28, label: "270 גרם" },
      { weight: 500, price: 48, label: "500 גרם" }
    ],
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/wPUvHwZONWYRtriV.jpg", // Updated image
    ingredients: [
      "סלק מגורד",
      "גזר מגורד",
      "תפוח עץ ירוק מגורד",
      "מיץ לימון טרי",
      "חומץ",
      "מלח אטלנטי",
      "פלפל לבן"
    ],
    dietary: ["vegetarian", "vegan", "gluten-free"],
    category: "ירקות טריים"
  },
  {
    id: 14,
    name: "סלט עגבניות חריף",
    description: "עגבניות שרי קלופות בתיבול שום ופלפל חריף",
    variations: [
      { weight: 270, price: 28, label: "270 גרם" },
      { weight: 500, price: 48, label: "500 גרם" }
    ],
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/xCSsskOqjezaUYNf.jpg", // Updated image
    ingredients: [
      "עגבניות שרי תמר קלופות",
      "שום טרי",
      "פלפל חריף",
      "שמן זית",
      "מלח אטלנטי"
    ],
    dietary: ["vegetarian", "vegan", "gluten-free", "spicy"],
    category: "ירקות טריים"
  },
  {
    id: 15,
    name: "סלט פלפל חריף ירוק",
    description: "פלפל ירוק מטוגן וקלוף בתיבול שום ולימון",
    variations: [
      { weight: 270, price: 28, label: "270 גרם" },
      { weight: 500, price: 48, label: "500 גרם" }
    ],
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/xXKfxhWudYTbckwx.jpg", // Updated image
    ingredients: [
      "פלפל ירוק מטוגן קלוף",
      "שום טרי",
      "מיץ לימון טרי",
      "שמן זית",
      "מלח אטלנטי"
    ],
    dietary: ["vegetarian", "vegan", "gluten-free", "spicy"],
    category: "ירקות טריים"
  },
  {
    id: 16,
    name: "סלט פלפל אדום על האש",
    description: "פלפל אדום קלוי על האש בתיבול שום ושמן זית",
    variations: [
      { weight: 270, price: 28, label: "270 גרם" },
      { weight: 500, price: 48, label: "500 גרם" }
    ],
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/xMTiOJpcnBikOAay.jpg", // Updated image
    ingredients: [
      "פלפל אדום קלוף",
      "שום טרי",
      "שמן זית",
      "מלח אטלנטי"
    ],
    dietary: ["vegetarian", "vegan", "gluten-free"],
    category: "ירקות טריים"
  },
  
  // סלטי חצילים - Eggplant Salads
  {
    id: 17,
    name: "חציל בלאדי במיונז",
    description: "חציל בלאדי צלוי על האש בתיבול מיונז ושום",
    variations: [
      { weight: 270, price: 28, label: "270 גרם" },
      { weight: 500, price: 48, label: "500 גרם" }
    ],
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/RrOJtbUwTgAbeOJZ.png", // Updated image
    ingredients: [
      "חציל בלאדי על האש",
      "מיונז",
      "שום טרי",
      "מיץ לימון טרי",
      "מלח אטלנטי",
      "פלפל לבן"
    ],
    dietary: ["vegetarian"],
    category: "חצילים"
  },
  {
    id: 18,
    name: "חציל בלאדי מטוגן",
    description: "חציל מטוגן בתיבול הריסה ביתית וכוסברה",
    variations: [
      { weight: 270, price: 28, label: "270 גרם" },
      { weight: 500, price: 48, label: "500 גרם" }
    ],
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663153209062/GSSZRxrhGQtquDSV.jpg", // Updated image
    ingredients: [
      "חציל מטוגן",
      "הריסה ביתית",
      "מלפפון חמוץ",
      "כוסברה",
      "מיץ לימון טרי",
      "מלח אטלנטי",
      "פלפל שחור"
    ],
    dietary: ["vegetarian", "vegan", "gluten-free"],
    category: "חצילים"
  }
];
