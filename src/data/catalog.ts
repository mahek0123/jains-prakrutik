export const BRAND = "JAIN'S PRAKRUTIK";
export const BRAND_TAGLINE = "Prakruti thi swasthya taraf";
export const PROMO_BANNER = "Extra discounts of Rs 300 at checkout. Save Min 50% on all orders and get free shipping";

export const CONTACT_INFO = {
  address: "7, Sardar, Bachansingh Industrial Premises C.H.S. Ltd., Sonawala Road, Infront of Corporate Avenue,, Mumbai, Maharashtra, Mumbai Suburban, 400063",
  email: "brightsteelmumbai@yahoo.com",
  phone: "+91 - 9322222251",
  phoneRaw: "+91932222251",
  hours: "24/7 Support",
  blurb: "Jain's Prakrutik offers pure, natural products from cold-pressed oils to wholesome foods and wellness essentials for a healthier lifestyle.",
};

export type Category = {
  slug: string;
  name: string;
  short: string;
  image: string;
  blurb: string;
};

export type ProductVariant = {
  size: string;
  price: number;
  mrp?: number | undefined;
  packOf?: string | number;
};

export type DescriptionPoint = {
  title: string;
  content: string;
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  price: number;
  mrp?: number | undefined;
  size: string;
  images: string[];
  description: string;
  highlights: string[];
  howToUse: string;
  bestSeller?: boolean;
  newArrival?: boolean;
  idealFor?: string;
  countryOfOrigin?: string;
  brandName?: string;
  ingredients?: string;
  productType?: string;
  fssaiNo?: string;
  packOf?: string | number;
  deliveryDays?: string;
  colorVariant?: string;
  variants?: ProductVariant[];
  descriptionPoints?: DescriptionPoint[];
};

export type Review = { name: string; date: string; text: string; product: string };

export const heroSlides = [
  { image: "/uploads/banners/banner-1.png", eyebrow: "Slow-cooked, bilona style", title: "Pure A2 Gir Cow Ghee &\nNatural Cold-Pressed Oils", cta: "Shop All Products", to: "all-products" },
  { image: "/uploads/banners/banner-2.png", eyebrow: "100% Pure & Unrefined", title: "Traditional Wood-Pressed\nOils for Daily Wellness", cta: "Explore Oils", to: "wood-pressed-oil" },
  { image: "/uploads/banners/banner-3.png", eyebrow: "Ancient Ayurvedic Healing", title: "Gir Gai Nabhya\nBelly Button Oil & Tonics", cta: "Shop Gir Cow Products", to: "gir-cow-products" },
  { image: "/uploads/banners/banner-4.png", eyebrow: "Superfood Nutrition", title: "Himalayan Sea Buckthorn\nBerry Powders & Capsules", cta: "Shop Sea Buckthorn", to: "sea-buckthorn" },
];

export const categories: Category[] = [
  { slug: "ghee", name: "Ghee", short: "Ghee", image: "/uploads/categories/ghee/image-1.png", blurb: "Granular, aromatic A2 ghee churned from curd in small batches." },
  { slug: "gir-cow-products", name: "Gir Cow Products", short: "Gir Cow", image: "/uploads/categories/gir-cow-products/image-1.png", blurb: "Traditional gau-based tonics and belly button oils for daily vitality." },
  { slug: "wood-pressed-oil", name: "Wood Pressed Oils", short: "Wood Pressed Oils", image: "/uploads/categories/wood-pressed-oil/image-1.png", blurb: "Pressed slowly in a wooden ghani so nothing good is lost to heat." },
  { slug: "sea-buckthorn", name: "Sea Buckthorn", short: "Sea Buckthorn", image: "/uploads/categories/sea-buckthorn/image-1.jpeg", blurb: "The bright orange berry, packed into powders, capsules and serums." },
  { slug: "food-supplements", name: "Food Supplements", short: "Supplements", image: "/uploads/categories/food-supplements/image-1.jpg", blurb: "Plant-based nutrition to fill the small gaps in a busy day." },
  { slug: "hair-skin-care", name: "Hair & Skin Care", short: "Hair & Skin", image: "/uploads/categories/hair-skin-care/image-1.jpg", blurb: "Herbal oils, cleansers and serums with ingredients you can read." },
  { slug: "jain-premix-gravy", name: "Jain Premix Gravy", short: "Premix Gravy", image: "/uploads/categories/jain-premix-gravy/image-1.png", blurb: "Rich, ready gravies and chutneys — pure Jain, no onion, no garlic." },
  { slug: "fruit-snacks", name: "Fruit Snacks", short: "Fruit Snacks", image: "/uploads/categories/fruit-snacks/image-1.png", blurb: "Crunchy freeze-dried fruit with nothing added." },
];

export const products: Product[] = [
  {
    "slug": "jains-prakrutik-wood-pressed-groundnut-oil",
    "name": "Jain's Prakrutik Wood-Pressed Groundnut Oil",
    "category": "wood-pressed-oil",
    "price": 550,
    "mrp": 600,
    "size": "1000 Ml",
    "images": [
      "/uploads/products/jains-prakrutik-wood-pressed-groundnut-oil/image-1.png",
      "/uploads/products/jains-prakrutik-wood-pressed-groundnut-oil/image-2.png",
      "/uploads/products/jains-prakrutik-wood-pressed-groundnut-oil/image-3.png"
    ],
    "description": "Quality Ingredients: The bottle label identifies the oil as 100 percent wood-pressed groundnut oil. Product Design: The oil comes in a transparent bottle with a white screw cap and a clearly printed product label. Hygiene & Standards: The sealed bottle design helps keep the cooking oil contained and protected before use. Versatile Occasion: This groundnut oil is suitable for everyday kitchen use and meal preparation. Variety & Options: The displayed packaging is also shown in a safflower oil variant under the same Prakrutik range. Daily Essential: Its convenient bottle format makes it practical for regular household cooking requirements.",
    "highlights": [
      "Quality Ingredients: The bottle label identifies the oil as 100 percent wood-pressed ground",
      "Product Design: The oil comes in a transparent bottle with a white screw cap and a cle",
      "Hygiene & Standards: The sealed bottle design helps keep the cooking oil contained and prot",
      "Versatile Occasion: This groundnut oil is suitable for everyday kitchen use and meal prepa"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": true,
    "newArrival": true,
    "idealFor": "Everyday Kitchen Use And Meal Preparation",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "100% Wood-Pressed Groundnut Oil",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "1000 Ml",
        "price": 550,
        "mrp": 600,
        "packOf": 1
      },
      {
        "size": "5000 Ml",
        "price": 2650,
        "mrp": 2700,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Quality Ingredients",
        "content": "The bottle label identifies the oil as 100 percent wood-pressed groundnut oil."
      },
      {
        "title": "Product Design",
        "content": "The oil comes in a transparent bottle with a white screw cap and a clearly printed product label."
      },
      {
        "title": "Hygiene & Standards",
        "content": "The sealed bottle design helps keep the cooking oil contained and protected before use."
      },
      {
        "title": "Versatile Occasion",
        "content": "This groundnut oil is suitable for everyday kitchen use and meal preparation."
      },
      {
        "title": "Variety & Options",
        "content": "The displayed packaging is also shown in a safflower oil variant under the same Prakrutik range."
      },
      {
        "title": "Daily Essential",
        "content": "Its convenient bottle format makes it practical for regular household cooking requirements."
      }
    ]
  },
  {
    "slug": "jains-prakrutik-nutrifusion-sea-buckthorn-moringa-500-mg-capsules",
    "name": "Jain's Prakrutik NutriFusion Sea Buckthorn Moringa 500 Mg Capsules",
    "category": "food-supplements",
    "price": 500,
    "mrp": 550,
    "size": "60 Capsules",
    "images": [
      "/uploads/products/jains-prakrutik-nutrifusion-sea-buckthorn-moringa-500-mg-capsules/image-1.jpg",
      "/uploads/products/jains-prakrutik-nutrifusion-sea-buckthorn-moringa-500-mg-capsules/image-2.jpg",
      "/uploads/products/jains-prakrutik-nutrifusion-sea-buckthorn-moringa-500-mg-capsules/image-3.jpg",
      "/uploads/products/jains-prakrutik-nutrifusion-sea-buckthorn-moringa-500-mg-capsules/image-4.jpg",
      "/uploads/products/jains-prakrutik-nutrifusion-sea-buckthorn-moringa-500-mg-capsules/image-5.jpg",
      "/uploads/products/jains-prakrutik-nutrifusion-sea-buckthorn-moringa-500-mg-capsules/image-6.png"
    ],
    "description": "Product Design: NutriFusion capsules combine sea buckthorn and moringa leaves in a compact 500 mg capsule format. Product Information: The packaging lists omega 3, 6, 7 and 9, vitamins A, B, C, E and K, B-complex, calcium, iron, potassium, magnesium and amino acids. User Experience: The capsules are presented in a sealed jar with a wide-mouth design for convenient storage and access. Versatile Occasion: This nutritional supplement is designed for easy inclusion in an everyday wellness routine. Ideal For: Suitable for adults looking for a capsule-based combination of sea buckthorn and moringa.",
    "highlights": [
      "Product Design: NutriFusion capsules combine sea buckthorn and moringa leaves in a com",
      "Product Information: The packaging lists omega 3, 6, 7 and 9, vitamins A, B, C, E and K, B-",
      "User Experience: The capsules are presented in a sealed jar with a wide-mouth design fo",
      "Versatile Occasion: This nutritional supplement is designed for easy inclusion in an every"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": true,
    "newArrival": false,
    "idealFor": "Immunity Support, Energy Enhancement, Skin Health, Bone & Joint Care, Brain Function, And Heart Health",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Sea Buckthorn, Moringa Leaves, Omega 3, 6, 7, 9, Vitamins A, B, C, E, K, B-Complex, Calcium, Iron, Potassium, Magnesium, Amino Acids",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "60 Capsules",
        "price": 500,
        "mrp": 550,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Product Design",
        "content": "NutriFusion capsules combine sea buckthorn and moringa leaves in a compact 500 mg capsule format."
      },
      {
        "title": "Product Information",
        "content": "The packaging lists omega 3, 6, 7 and 9, vitamins A, B, C, E and K, B-complex, calcium, iron, potassium, magnesium and amino acids."
      },
      {
        "title": "User Experience",
        "content": "The capsules are presented in a sealed jar with a wide-mouth design for convenient storage and access."
      },
      {
        "title": "Versatile Occasion",
        "content": "This nutritional supplement is designed for easy inclusion in an everyday wellness routine."
      },
      {
        "title": "Ideal For",
        "content": "Suitable for adults looking for a capsule-based combination of sea buckthorn and moringa."
      }
    ]
  },
  {
    "slug": "100-wood-pressed-walnut-oil",
    "name": "100% Wood Pressed Walnut Oil",
    "category": "wood-pressed-oil",
    "price": 660,
    "mrp": 700,
    "size": "100 Ml",
    "images": [
      "/uploads/products/100-wood-pressed-walnut-oil/image-1.png",
      "/uploads/products/100-wood-pressed-walnut-oil/image-2.png",
      "/uploads/products/100-wood-pressed-walnut-oil/image-3.png",
      "/uploads/products/100-wood-pressed-walnut-oil/image-4.jpg",
      "/uploads/products/100-wood-pressed-walnut-oil/image-5.jpg"
    ],
    "description": "Quality Ingredients: The bottle label identifies the product as 100% wood pressed walnut oil. Product Design: The oil is presented in a clear, rectangular bottle that makes the golden liquid visible. Taste & Experience: The golden-hued walnut oil offers a distinctive oil presentation for everyday use. Hygiene & Standards: The bottle features a sealed metallic screw cap and a neatly printed product label. Daily Essential: Its compact bottle format makes it convenient to store and keep within reach.",
    "highlights": [
      "Quality Ingredients: The bottle label identifies the product as 100% wood pressed walnut oi",
      "Product Design: The oil is presented in a clear, rectangular bottle that makes the gol",
      "Taste & Experience: The golden-hued walnut oil offers a distinctive oil presentation for e",
      "Hygiene & Standards: The bottle features a sealed metallic screw cap and a neatly printed p"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": false,
    "newArrival": true,
    "idealFor": "Everyday Use",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "100% Walnut Oil",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "100 Ml",
        "price": 660,
        "mrp": 700,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Quality Ingredients",
        "content": "The bottle label identifies the product as 100% wood pressed walnut oil."
      },
      {
        "title": "Product Design",
        "content": "The oil is presented in a clear, rectangular bottle that makes the golden liquid visible."
      },
      {
        "title": "Taste & Experience",
        "content": "The golden-hued walnut oil offers a distinctive oil presentation for everyday use."
      },
      {
        "title": "Hygiene & Standards",
        "content": "The bottle features a sealed metallic screw cap and a neatly printed product label."
      },
      {
        "title": "Daily Essential",
        "content": "Its compact bottle format makes it convenient to store and keep within reach."
      }
    ]
  },
  {
    "slug": "wood-pressed-almond-oil",
    "name": "Wood Pressed Almond Oil",
    "category": "wood-pressed-oil",
    "price": 550,
    "mrp": 600,
    "size": "100 Ml",
    "images": [
      "/uploads/products/wood-pressed-almond-oil/image-1.png",
      "/uploads/products/wood-pressed-almond-oil/image-2.png",
      "/uploads/products/wood-pressed-almond-oil/image-3.jpg",
      "/uploads/products/wood-pressed-almond-oil/image-4.jpg"
    ],
    "description": "Quality Ingredients: The bottle contains almond oil made from almonds. Product Design: The oil is presented in a clear, compact bottle with a sealed metallic cap. Taste & Experience: Its clear golden colour reflects the natural appearance of almond oil. Hygiene & Standards: The packaged oil features a front label with product details and a secure closure. Versatile Occasion: The compact bottle is suitable for convenient storage and everyday use.",
    "highlights": [
      "Quality Ingredients: The bottle contains almond oil made from almonds.",
      "Product Design: The oil is presented in a clear, compact bottle with a sealed metallic",
      "Taste & Experience: Its clear golden colour reflects the natural appearance of almond oil.",
      "Hygiene & Standards: The packaged oil features a front label with product details and a sec"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": false,
    "newArrival": true,
    "idealFor": "Everyday Use",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Almonds",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "100 Ml",
        "price": 550,
        "mrp": 600,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Quality Ingredients",
        "content": "The bottle contains almond oil made from almonds."
      },
      {
        "title": "Product Design",
        "content": "The oil is presented in a clear, compact bottle with a sealed metallic cap."
      },
      {
        "title": "Taste & Experience",
        "content": "Its clear golden colour reflects the natural appearance of almond oil."
      },
      {
        "title": "Hygiene & Standards",
        "content": "The packaged oil features a front label with product details and a secure closure."
      },
      {
        "title": "Versatile Occasion",
        "content": "The compact bottle is suitable for convenient storage and everyday use."
      }
    ]
  },
  {
    "slug": "100-wood-pressed-mustard-oil",
    "name": "100% Wood Pressed Mustard Oil",
    "category": "wood-pressed-oil",
    "price": 330,
    "mrp": 380,
    "size": "400 Ml",
    "images": [
      "/uploads/products/100-wood-pressed-mustard-oil/image-1.png",
      "/uploads/products/100-wood-pressed-mustard-oil/image-2.png",
      "/uploads/products/100-wood-pressed-mustard-oil/image-3.png",
      "/uploads/products/100-wood-pressed-mustard-oil/image-4.png"
    ],
    "description": "Quality Ingredients: The bottle is labelled as 100% mustard oil made from wood pressing. Product Design: It comes in a transparent bottle with a white screw cap and a clearly printed front label. Taste & Experience: The deep golden-brown oil is presented as mustard oil for everyday cooking use. Hygiene & Standards: The sealed bottle design helps keep the oil contained until use. Daily Essential: This mustard oil is suitable for regular kitchen and cooking needs.",
    "highlights": [
      "Quality Ingredients: The bottle is labelled as 100% mustard oil made from wood pressing.",
      "Product Design: It comes in a transparent bottle with a white screw cap and a clearly",
      "Taste & Experience: The deep golden-brown oil is presented as mustard oil for everyday coo",
      "Hygiene & Standards: The sealed bottle design helps keep the oil contained until use."
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": false,
    "newArrival": true,
    "idealFor": "Regular Kitchen And Cooking Needs",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "100% Mustard Oil",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "400 Ml",
        "price": 330,
        "mrp": 380,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Quality Ingredients",
        "content": "The bottle is labelled as 100% mustard oil made from wood pressing."
      },
      {
        "title": "Product Design",
        "content": "It comes in a transparent bottle with a white screw cap and a clearly printed front label."
      },
      {
        "title": "Taste & Experience",
        "content": "The deep golden-brown oil is presented as mustard oil for everyday cooking use."
      },
      {
        "title": "Hygiene & Standards",
        "content": "The sealed bottle design helps keep the oil contained until use."
      },
      {
        "title": "Daily Essential",
        "content": "This mustard oil is suitable for regular kitchen and cooking needs."
      }
    ]
  },
  {
    "slug": "jains-prakrutik-freeze-dried-mango-fruit-snacks-pack-of-2",
    "name": "Jain's Prakrutik Freeze Dried Mango Fruit Snacks Pack Of 2",
    "category": "fruit-snacks",
    "price": 310,
    "mrp": 320,
    "size": "18gm + 18gm",
    "images": [
      "/uploads/products/jains-prakrutik-freeze-dried-mango-fruit-snacks-pack-of-2/image-1.png",
      "/uploads/products/jains-prakrutik-freeze-dried-mango-fruit-snacks-pack-of-2/image-2.png",
      "/uploads/products/jains-prakrutik-freeze-dried-mango-fruit-snacks-pack-of-2/image-3.jpg",
      "/uploads/products/jains-prakrutik-freeze-dried-mango-fruit-snacks-pack-of-2/image-4.jpg"
    ],
    "description": "Quality Ingredients: Made with real mango fruit and presented as a 100 percent natural snack on the pack. Product Design: The resealable stand-up pouch features a mango-themed design and clearly identifies the snack as crunchy fruit bites. Taste & Experience: Freeze-dried mango pieces offer a light, crunchy fruit-snacking experience. Hygiene & Standards: The pack displays an FSSAI licence mark and states that the mango is washed, sliced and freeze dried. Dietary Suitability: The packaging states that the product contains no added preservatives. Versatile Occasion: The mango snack can be enjoyed on its own or used with beverages and desserts as suggested on the pack.",
    "highlights": [
      "Quality Ingredients: Made with real mango fruit and presented as a 100 percent natural snac",
      "Product Design: The resealable stand-up pouch features a mango-themed design and clear",
      "Taste & Experience: Freeze-dried mango pieces offer a light, crunchy fruit-snacking experi",
      "Hygiene & Standards: The pack displays an FSSAI licence mark and states that the mango is w"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": true,
    "newArrival": true,
    "idealFor": "Healthy On-The-Go Snacking; Kids And Adults",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "100% Mango (Freeze-Dried)",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "18gm + 18gm",
        "price": 310,
        "mrp": 320,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Quality Ingredients",
        "content": "Made with real mango fruit and presented as a 100 percent natural snack on the pack."
      },
      {
        "title": "Product Design",
        "content": "The resealable stand-up pouch features a mango-themed design and clearly identifies the snack as crunchy fruit bites."
      },
      {
        "title": "Taste & Experience",
        "content": "Freeze-dried mango pieces offer a light, crunchy fruit-snacking experience."
      },
      {
        "title": "Hygiene & Standards",
        "content": "The pack displays an FSSAI licence mark and states that the mango is washed, sliced and freeze dried."
      },
      {
        "title": "Dietary Suitability",
        "content": "The packaging states that the product contains no added preservatives."
      },
      {
        "title": "Versatile Occasion",
        "content": "The mango snack can be enjoyed on its own or used with beverages and desserts as suggested on the pack."
      }
    ]
  },
  {
    "slug": "wood-pressed-kerala-virgin-coconut-hair-growth-oil",
    "name": "Wood Pressed Kerala Virgin Coconut Hair Growth Oil",
    "category": "wood-pressed-oil",
    "price": 299,
    "mrp": 350,
    "size": "100 Ml",
    "images": [
      "/uploads/products/wood-pressed-kerala-virgin-coconut-hair-growth-oil/image-1.png",
      "/uploads/products/wood-pressed-kerala-virgin-coconut-hair-growth-oil/image-2.jpg",
      "/uploads/products/wood-pressed-kerala-virgin-coconut-hair-growth-oil/image-3.png",
      "/uploads/products/wood-pressed-kerala-virgin-coconut-hair-growth-oil/image-4.png",
      "/uploads/products/wood-pressed-kerala-virgin-coconut-hair-growth-oil/image-5.png"
    ],
    "description": "Key Ingredients: The label highlights wood-pressed Kerala virgin coconut oil and Ayurvedic herbs. Product Design: The transparent bottle showcases the oil and features a clearly printed hair growth oil label. Skin Feel & Application: The comb-style applicator cap supports direct application to the scalp and hair. Versatile Occasion: This hair oil is suitable for incorporating into regular hair care routines. Beauty Essential: The compact bottle design makes it a practical addition to everyday hair care.",
    "highlights": [
      "Key Ingredients: The label highlights wood-pressed Kerala virgin coconut oil and Ayurve",
      "Product Design: The transparent bottle showcases the oil and features a clearly printe",
      "Skin Feel & Application: The comb-style applicator cap supports direct application to the scalp",
      "Versatile Occasion: This hair oil is suitable for incorporating into regular hair care rou"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": false,
    "newArrival": false,
    "idealFor": "Scalp Massage And Regular Hair Care; Men And Women",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Wood-Pressed Kerala Virgin Coconut Oil, Ayurvedic Herbs, 14 Raw Herbs With Sea Buckthorn.",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "100 Ml",
        "price": 299,
        "mrp": 350,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Key Ingredients",
        "content": "The label highlights wood-pressed Kerala virgin coconut oil and Ayurvedic herbs."
      },
      {
        "title": "Product Design",
        "content": "The transparent bottle showcases the oil and features a clearly printed hair growth oil label."
      },
      {
        "title": "Skin Feel & Application",
        "content": "The comb-style applicator cap supports direct application to the scalp and hair."
      },
      {
        "title": "Versatile Occasion",
        "content": "This hair oil is suitable for incorporating into regular hair care routines."
      },
      {
        "title": "Beauty Essential",
        "content": "The compact bottle design makes it a practical addition to everyday hair care."
      }
    ]
  },
  {
    "slug": "jains-prakrutik-100-wood-pressed-sesame-oil",
    "name": "Jain's Prakrutik 100% Wood-Pressed Sesame Oil",
    "category": "wood-pressed-oil",
    "price": 440,
    "mrp": 499,
    "size": "400 Ml",
    "images": [
      "/uploads/products/jains-prakrutik-100-wood-pressed-sesame-oil/image-1.png",
      "/uploads/products/jains-prakrutik-100-wood-pressed-sesame-oil/image-2.png",
      "/uploads/products/jains-prakrutik-100-wood-pressed-sesame-oil/image-3.png",
      "/uploads/products/jains-prakrutik-100-wood-pressed-sesame-oil/image-4.png"
    ],
    "description": "Quality Ingredients: The bottle contains 100% sesame oil made from wood-pressed sesame seeds. Product Design: The oil is packed in a transparent bottle with a secure white screw cap and an easy-to-read label. Taste & Experience: Its golden amber colour reflects the natural appearance of sesame oil. Versatile Occasion: This sesame oil is suitable for everyday kitchen use. Hygiene & Standards: The sealed bottle provides a convenient and hygienic format for storage and handling. Dietary Suitability: The label identifies the product as 100% sesame oil.",
    "highlights": [
      "Quality Ingredients: The bottle contains 100% sesame oil made from wood-pressed sesame seed",
      "Product Design: The oil is packed in a transparent bottle with a secure white screw ca",
      "Taste & Experience: Its golden amber colour reflects the natural appearance of sesame oil.",
      "Versatile Occasion: This sesame oil is suitable for everyday kitchen use."
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": true,
    "newArrival": false,
    "idealFor": "Everyday Kitchen Use And Cooking",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "100% Wood-Pressed Sesame Oil",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "400 Ml",
        "price": 440,
        "mrp": 499,
        "packOf": 1
      },
      {
        "size": "1000 Ml",
        "price": 730,
        "mrp": 780,
        "packOf": 1
      },
      {
        "size": "5000 Ml",
        "price": 3549,
        "mrp": 3799,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Quality Ingredients",
        "content": "The bottle contains 100% sesame oil made from wood-pressed sesame seeds."
      },
      {
        "title": "Product Design",
        "content": "The oil is packed in a transparent bottle with a secure white screw cap and an easy-to-read label."
      },
      {
        "title": "Taste & Experience",
        "content": "Its golden amber colour reflects the natural appearance of sesame oil."
      },
      {
        "title": "Versatile Occasion",
        "content": "This sesame oil is suitable for everyday kitchen use."
      },
      {
        "title": "Hygiene & Standards",
        "content": "The sealed bottle provides a convenient and hygienic format for storage and handling."
      },
      {
        "title": "Dietary Suitability",
        "content": "The label identifies the product as 100% sesame oil."
      }
    ]
  },
  {
    "slug": "jains-red-gravy-premix-100-g-pack-of-2",
    "name": "Jain's Red Gravy Premix 100 G Pack Of 2",
    "category": "jain-premix-gravy",
    "price": 390,
    "mrp": 400,
    "size": "100 Gram X2",
    "images": [
      "/uploads/products/jains-red-gravy-premix-100-g-pack-of-2/image-1.png",
      "/uploads/products/jains-red-gravy-premix-100-g-pack-of-2/image-2.jpg",
      "/uploads/products/jains-red-gravy-premix-100-g-pack-of-2/image-3.png",
      "/uploads/products/jains-red-gravy-premix-100-g-pack-of-2/image-4.png"
    ],
    "description": "Product Design: Jain's Prakrutic Red Gravy Premix is packed in a resealable stand-up pouch with a clearly labelled 100 g quantity. Taste & Experience: The premix is presented as a rich red gravy base for preparing flavourful dishes. Dietary Suitability: The packaging highlights a Jain-friendly preparation with no onion and no garlic. Quality Ingredients: The front label showcases a blend of visible herbs, spices and ingredients associated with red gravy preparation. Versatile Occasion: This premix is suited for convenient home cooking when preparing red gravy dishes. Food Essential: The compact pouch format makes it a practical addition to everyday kitchen ingredients.",
    "highlights": [
      "Product Design: Jain's Prakrutic Red Gravy Premix is packed in a resealable stand-up p",
      "Taste & Experience: The premix is presented as a rich red gravy base for preparing flavour",
      "Dietary Suitability: The packaging highlights a Jain-friendly preparation with no onion and",
      "Quality Ingredients: The front label showcases a blend of visible herbs, spices and ingredi"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": false,
    "newArrival": true,
    "idealFor": "Jain Diet Followers; Quick Curry/Sabzi Preparation",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Tomato Powder, Kashmiri Red Chili Powder, Coriander Powder, Cumin Seeds Powder, Himalayan Pink Salt, Ginger Powder, Turmeric Powder",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "100 Gram X2",
        "price": 390,
        "mrp": 400,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Product Design",
        "content": "Jain's Prakrutic Red Gravy Premix is packed in a resealable stand-up pouch with a clearly labelled 100 g quantity."
      },
      {
        "title": "Taste & Experience",
        "content": "The premix is presented as a rich red gravy base for preparing flavourful dishes."
      },
      {
        "title": "Dietary Suitability",
        "content": "The packaging highlights a Jain-friendly preparation with no onion and no garlic."
      },
      {
        "title": "Quality Ingredients",
        "content": "The front label showcases a blend of visible herbs, spices and ingredients associated with red gravy preparation."
      },
      {
        "title": "Versatile Occasion",
        "content": "This premix is suited for convenient home cooking when preparing red gravy dishes."
      },
      {
        "title": "Food Essential",
        "content": "The compact pouch format makes it a practical addition to everyday kitchen ingredients."
      }
    ]
  },
  {
    "slug": "jains-prakrutik-moms-touch-acidity-relief-mukhwas",
    "name": "Jain's Prakrutik Mom's Touch Acidity Relief Mukhwas",
    "category": "food-supplements",
    "price": 330,
    "mrp": 350,
    "size": "200 Gram",
    "images": [
      "/uploads/products/jains-prakrutik-moms-touch-acidity-relief-mukhwas/image-1.jpg",
      "/uploads/products/jains-prakrutik-moms-touch-acidity-relief-mukhwas/image-2.jpg",
      "/uploads/products/jains-prakrutik-moms-touch-acidity-relief-mukhwas/image-3.png",
      "/uploads/products/jains-prakrutik-moms-touch-acidity-relief-mukhwas/image-4.jpg"
    ],
    "description": "Product Design: The mukhwas comes in a compact cylindrical shaker bottle with a black screw cap for convenient dispensing. Taste & Experience: The product is presented as a healthy and tasty mukhwas on the front label. Quality Ingredients: The bottle contains a visible beige, granular mukhwas blend. Versatile Occasion: Its compact pack makes it suitable for keeping on a kitchen counter, dining table, or while travelling. Variety & Options: The green front label clearly identifies the variant as Acidity Relief. Daily Essential: This packaged mukhwas is designed for convenient everyday use after meals.",
    "highlights": [
      "Product Design: The mukhwas comes in a compact cylindrical shaker bottle with a black",
      "Taste & Experience: The product is presented as a healthy and tasty mukhwas on the front l",
      "Quality Ingredients: The bottle contains a visible beige, granular mukhwas blend.",
      "Versatile Occasion: Its compact pack makes it suitable for keeping on a kitchen counter, d"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": false,
    "newArrival": false,
    "idealFor": "After-Meal Digestion And Acidity Relief; Kitchen, Dining Table, Travel",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Mukhwas Seeds & Herbs Blend (Beige Granular Mix)",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "200 Gram",
        "price": 330,
        "mrp": 350,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Product Design",
        "content": "The mukhwas comes in a compact cylindrical shaker bottle with a black screw cap for convenient dispensing."
      },
      {
        "title": "Taste & Experience",
        "content": "The product is presented as a healthy and tasty mukhwas on the front label."
      },
      {
        "title": "Quality Ingredients",
        "content": "The bottle contains a visible beige, granular mukhwas blend."
      },
      {
        "title": "Versatile Occasion",
        "content": "Its compact pack makes it suitable for keeping on a kitchen counter, dining table, or while travelling."
      },
      {
        "title": "Variety & Options",
        "content": "The green front label clearly identifies the variant as Acidity Relief."
      },
      {
        "title": "Daily Essential",
        "content": "This packaged mukhwas is designed for convenient everyday use after meals."
      }
    ]
  },
  {
    "slug": "jains-prakrutik-sea-buckthorn-capsules",
    "name": "Jains Prakrutik Sea Buckthorn Capsules",
    "category": "food-supplements",
    "price": 699,
    "mrp": 799,
    "size": "60 Capsules",
    "images": [
      "/uploads/products/jains-prakrutik-sea-buckthorn-capsules/image-1.png",
      "/uploads/products/jains-prakrutik-sea-buckthorn-capsules/image-2.jpg",
      "/uploads/products/jains-prakrutik-sea-buckthorn-capsules/image-3.png"
    ],
    "description": "Product Design: The product is presented in a compact jar with a light yellow screw-top lid and a clearly labelled capsule format. Premium Quality: The label identifies sea buckthorn capsules and highlights omega 3, 6, 7 and 9. User Experience: The jar packaging is designed for convenient storage and everyday handling. Versatile Occasion: The product is positioned on the label for wellness support related to the heart, skin, eyes and immunity. Quality Assurance: The packaging displays the Jains Prakrutik brand name along with illustrative wellness icons.",
    "highlights": [
      "Product Design: The product is presented in a compact jar with a light yellow screw-to",
      "Premium Quality: The label identifies sea buckthorn capsules and highlights omega 3, 6,",
      "User Experience: The jar packaging is designed for convenient storage and everyday hand",
      "Versatile Occasion: The product is positioned on the label for wellness support related to"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": true,
    "newArrival": false,
    "idealFor": "Heart Health And Overall Wellness Support",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Sea Buckthorn Capsules",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "60 Capsules",
        "price": 699,
        "mrp": 799,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Product Design",
        "content": "The product is presented in a compact jar with a light yellow screw-top lid and a clearly labelled capsule format."
      },
      {
        "title": "Premium Quality",
        "content": "The label identifies sea buckthorn capsules and highlights omega 3, 6, 7 and 9."
      },
      {
        "title": "User Experience",
        "content": "The jar packaging is designed for convenient storage and everyday handling."
      },
      {
        "title": "Versatile Occasion",
        "content": "The product is positioned on the label for wellness support related to the heart, skin, eyes and immunity."
      },
      {
        "title": "Quality Assurance",
        "content": "The packaging displays the Jains Prakrutik brand name along with illustrative wellness icons."
      }
    ]
  },
  {
    "slug": "jains-prakrutik-seabuckthorn-face-serum-and-roll-on-face-serum",
    "name": "Jain's Prakrutik Seabuckthorn Face Serum And Roll On Face Serum Pack Of 2 Combo",
    "category": "sea-buckthorn",
    "price": 320,
    "mrp": 370,
    "size": "8 Ml + 8 Ml",
    "images": [
      "/uploads/products/jains-prakrutik-seabuckthorn-face-serum-and-roll-on-face-serum/image-1.png",
      "/uploads/products/jains-prakrutik-seabuckthorn-face-serum-and-roll-on-face-serum/image-2.png",
      "/uploads/products/jains-prakrutik-seabuckthorn-face-serum-and-roll-on-face-serum/image-3.png"
    ],
    "description": "Key Ingredients: Formulated with wood pressed seabuckthorn, almond, walnut, and coconut oils. Product Design: The face serum comes in a compact roll-on bottle with a metallic gold cap. Skin Feel and Application: It is designed to be gently massaged onto clean skin and used daily in the morning and at night. Skin Type Suitability: The serum is labelled suitable for all skin types. Beauty Essential: The formula is presented as rich in antioxidants and vitamins to nourish and hydrate the skin. Quality Assurance: The packaging highlights natural extracts, cruelty-free, paraben-free, and sulphate-free formulation claims.",
    "highlights": [
      "Key Ingredients: Formulated with wood pressed seabuckthorn, almond, walnut, and coconut",
      "Product Design: The face serum comes in a compact roll-on bottle with a metallic gold",
      "Skin Feel and Application: It is designed to be gently massaged onto clean skin and used daily in",
      "Skin Type Suitability: The serum is labelled suitable for all skin types."
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": false,
    "newArrival": false,
    "idealFor": "All Skin Types; Daily Morning And Night Use",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Wood-Pressed Sea Buckthorn, Almond, Walnut & Coconut Oils",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "8 Ml + 8 Ml",
        "price": 320,
        "mrp": 370,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Key Ingredients",
        "content": "Formulated with wood pressed seabuckthorn, almond, walnut, and coconut oils."
      },
      {
        "title": "Product Design",
        "content": "The face serum comes in a compact roll-on bottle with a metallic gold cap."
      },
      {
        "title": "Skin Feel and Application",
        "content": "It is designed to be gently massaged onto clean skin and used daily in the morning and at night."
      },
      {
        "title": "Skin Type Suitability",
        "content": "The serum is labelled suitable for all skin types."
      },
      {
        "title": "Beauty Essential",
        "content": "The formula is presented as rich in antioxidants and vitamins to nourish and hydrate the skin."
      },
      {
        "title": "Quality Assurance",
        "content": "The packaging highlights natural extracts, cruelty-free, paraben-free, and sulphate-free formulation claims."
      }
    ]
  },
  {
    "slug": "jains-prakrutik-sea-buckthorn-dehydrated-powder",
    "name": "Jain's Prakrutik Sea Buckthorn Dehydrated Powder",
    "category": "sea-buckthorn",
    "price": 1550,
    "mrp": 1800,
    "size": "200 Gram",
    "images": [
      "/uploads/products/jains-prakrutik-sea-buckthorn-dehydrated-powder/image-1.jpg",
      "/uploads/products/jains-prakrutik-sea-buckthorn-dehydrated-powder/image-2.jpg",
      "/uploads/products/jains-prakrutik-sea-buckthorn-dehydrated-powder/image-3.png",
      "/uploads/products/jains-prakrutik-sea-buckthorn-dehydrated-powder/image-4.jpg"
    ],
    "description": "Product Design: Jains Prakrutik Sea Buckthorn Dehydrated Powder is presented in a compact bottle with a secure black cap. Quality Ingredients: The product is made from sea buckthorn powder, as stated on the packaging. Taste & Experience: The dehydrated powder format is suitable for convenient use in everyday routines. Dietary Suitability: The packaging highlights vitamin C, omega 3, omega 6, omega 7, omega 9, amino acids, vitamins, minerals and antioxidants. Variety & Options: The bottle label identifies this product as sea buckthorn dehydrated powder. Daily Essential: Its compact bottle design makes it easy to store at home.",
    "highlights": [
      "Product Design: Jains Prakrutik Sea Buckthorn Dehydrated Powder is presented in a comp",
      "Quality Ingredients: The product is made from sea buckthorn powder, as stated on the packag",
      "Taste & Experience: The dehydrated powder format is suitable for convenient use in everyda",
      "Dietary Suitability: The packaging highlights vitamin C, omega 3, omega 6, omega 7, omega 9"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": false,
    "newArrival": true,
    "idealFor": "Adding To Juices And Daily Nutrition; Vitamin C & Omega Support",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Sea Buckthorn Pulp Powder",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "200 Gram",
        "price": 1550,
        "mrp": 1800,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Product Design",
        "content": "Jains Prakrutik Sea Buckthorn Dehydrated Powder is presented in a compact bottle with a secure black cap."
      },
      {
        "title": "Quality Ingredients",
        "content": "The product is made from sea buckthorn powder, as stated on the packaging."
      },
      {
        "title": "Taste & Experience",
        "content": "The dehydrated powder format is suitable for convenient use in everyday routines."
      },
      {
        "title": "Dietary Suitability",
        "content": "The packaging highlights vitamin C, omega 3, omega 6, omega 7, omega 9, amino acids, vitamins, minerals and antioxidants."
      },
      {
        "title": "Variety & Options",
        "content": "The bottle label identifies this product as sea buckthorn dehydrated powder."
      },
      {
        "title": "Daily Essential",
        "content": "Its compact bottle design makes it easy to store at home."
      }
    ]
  },
  {
    "slug": "wood-pressed-virgin-coconut-oil",
    "name": "Wood-Pressed Virgin Coconut Oil",
    "category": "wood-pressed-oil",
    "price": 485,
    "mrp": 535,
    "size": "400 Ml",
    "images": [
      "/uploads/products/wood-pressed-virgin-coconut-oil/image-1.png",
      "/uploads/products/wood-pressed-virgin-coconut-oil/image-2.jpg",
      "/uploads/products/wood-pressed-virgin-coconut-oil/image-3.jpg",
      "/uploads/products/wood-pressed-virgin-coconut-oil/image-4.png",
      "/uploads/products/wood-pressed-virgin-coconut-oil/image-5.png"
    ],
    "description": "Quality Ingredients: The label identifies the product as 100% virgin coconut oil made using a wood-pressed process. Product Design: The oil comes in a clear bottle with a white screw cap and an easy-to-read front label. Taste & Experience: The packaging highlights a fresh taste and aroma. Versatile Occasion: The label presents it for cooking, eating raw and application. Hygiene & Standards: The sealed bottle helps keep the packaged oil contained until use.",
    "highlights": [
      "Quality Ingredients: The label identifies the product as 100% virgin coconut oil made using",
      "Product Design: The oil comes in a clear bottle with a white screw cap and an easy-to-",
      "Taste & Experience: The packaging highlights a fresh taste and aroma.",
      "Versatile Occasion: The label presents it for cooking, eating raw and application."
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": true,
    "newArrival": false,
    "idealFor": "Cooking, Eating Raw, And Application",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "100% Virgin Coconut Oil",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "400 Ml",
        "price": 485,
        "mrp": 535,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Quality Ingredients",
        "content": "The label identifies the product as 100% virgin coconut oil made using a wood-pressed process."
      },
      {
        "title": "Product Design",
        "content": "The oil comes in a clear bottle with a white screw cap and an easy-to-read front label."
      },
      {
        "title": "Taste & Experience",
        "content": "The packaging highlights a fresh taste and aroma."
      },
      {
        "title": "Versatile Occasion",
        "content": "The label presents it for cooking, eating raw and application."
      },
      {
        "title": "Hygiene & Standards",
        "content": "The sealed bottle helps keep the packaged oil contained until use."
      }
    ]
  },
  {
    "slug": "gir-gai-nasya-nasal-drops-15-ml",
    "name": "Gir Gai Nasya Nasal Drops 15 Ml",
    "category": "gir-cow-products",
    "price": 299,
    "mrp": 350,
    "size": "15 Ml",
    "images": [
      "/uploads/products/gir-gai-nasya-nasal-drops-15-ml/image-1.jpg",
      "/uploads/products/gir-gai-nasya-nasal-drops-15-ml/image-2.png",
      "/uploads/products/gir-gai-nasya-nasal-drops-15-ml/image-3.png"
    ],
    "description": "Product Design: Gir Gai Nasya is presented in a compact dark bottle with a white dropper cap and metallic collar. User Experience: The dropper-style closure is designed for controlled dispensing. Premium Quality: The bottle features a detailed green and cream label with Gir Gai branding. Variety & Options: The label clearly identifies the product as Gir Gai Nasya in a 15 ml pack. Lifestyle Essential: Its compact size makes it convenient to keep at home or carry while travelling.",
    "highlights": [
      "Product Design: Gir Gai Nasya is presented in a compact dark bottle with a white dropp",
      "User Experience: The dropper-style closure is designed for controlled dispensing.",
      "Premium Quality: The bottle features a detailed green and cream label with Gir Gai bran",
      "Variety & Options: The label clearly identifies the product as Gir Gai Nasya in a 15 ml p"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": false,
    "newArrival": false,
    "idealFor": "Nasal Care, Seasonal Discomfort; Daily Use",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Ayurvedic Herbal Oil (As Per Label)",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "15 Ml",
        "price": 299,
        "mrp": 350,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Product Design",
        "content": "Gir Gai Nasya is presented in a compact dark bottle with a white dropper cap and metallic collar."
      },
      {
        "title": "User Experience",
        "content": "The dropper-style closure is designed for controlled dispensing."
      },
      {
        "title": "Premium Quality",
        "content": "The bottle features a detailed green and cream label with Gir Gai branding."
      },
      {
        "title": "Variety & Options",
        "content": "The label clearly identifies the product as Gir Gai Nasya in a 15 ml pack."
      },
      {
        "title": "Lifestyle Essential",
        "content": "Its compact size makes it convenient to keep at home or carry while travelling."
      }
    ]
  },
  {
    "slug": "just-natural-neem-tablets-dietary-supplement",
    "name": "Just Natural Neem Tablets Dietary Supplement",
    "category": "food-supplements",
    "price": 399,
    "mrp": 449,
    "size": "120 Tablets",
    "images": [
      "/uploads/products/just-natural-neem-tablets-dietary-supplement/image-1.png",
      "/uploads/products/just-natural-neem-tablets-dietary-supplement/image-2.png",
      "/uploads/products/just-natural-neem-tablets-dietary-supplement/image-3.jpg",
      "/uploads/products/just-natural-neem-tablets-dietary-supplement/image-4.jpg",
      "/uploads/products/just-natural-neem-tablets-dietary-supplement/image-5.png"
    ],
    "description": "Product Design: The supplement is packed in a compact jar with a white screw-on lid and a printed front label. Product Type: The label identifies the product as neem tablets and a natural dietary supplement. Quantity: The jar displays a quantity of 120 tablets. Label Details: The packaging highlights nature's purity and features the phrase From Blood To Skin. Packaging: The jar includes a sealed, labelled container designed for convenient storage.",
    "highlights": [
      "Product Design: The supplement is packed in a compact jar with a white screw-on lid an",
      "Product Type: The label identifies the product as neem tablets and a natural dietary",
      "Quantity: The jar displays a quantity of 120 tablets.",
      "Label Details: The packaging highlights nature's purity and features the phrase From"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": true,
    "newArrival": false,
    "idealFor": "Skin Health And Blood Purification Support",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Neem",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "120 Tablets",
        "price": 399,
        "mrp": 449,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Product Design",
        "content": "The supplement is packed in a compact jar with a white screw-on lid and a printed front label."
      },
      {
        "title": "Product Type",
        "content": "The label identifies the product as neem tablets and a natural dietary supplement."
      },
      {
        "title": "Quantity",
        "content": "The jar displays a quantity of 120 tablets."
      },
      {
        "title": "Label Details",
        "content": "The packaging highlights nature's purity and features the phrase From Blood To Skin."
      },
      {
        "title": "Packaging",
        "content": "The jar includes a sealed, labelled container designed for convenient storage."
      }
    ]
  },
  {
    "slug": "jains-prakrutik-seabuckthorn-face-serum-pack-of-2",
    "name": "Jain's Prakrutik Seabuckthorn Face Serum Pack Of 2",
    "category": "sea-buckthorn",
    "price": 440,
    "mrp": 500,
    "size": "8 Ml",
    "images": [
      "/uploads/products/jains-prakrutik-seabuckthorn-face-serum-pack-of-2/image-1.png",
      "/uploads/products/jains-prakrutik-seabuckthorn-face-serum-pack-of-2/image-2.png",
      "/uploads/products/jains-prakrutik-seabuckthorn-face-serum-pack-of-2/image-3.png",
      "/uploads/products/jains-prakrutik-seabuckthorn-face-serum-pack-of-2/image-4.png",
      "/uploads/products/jains-prakrutik-seabuckthorn-face-serum-pack-of-2/image-5.png"
    ],
    "description": "Key Ingredients: Formulated with wood pressed seabuckthorn, almond, walnut, and coconut oils. Product Design: The face serum comes in a compact roll-on bottle with a metallic gold cap. Skin Feel and Application: It is designed to be gently massaged onto clean skin and used daily in the morning and at night. Skin Type Suitability: The serum is labelled suitable for all skin types. Beauty Essential: The formula is presented as rich in antioxidants and vitamins to nourish and hydrate the skin. Quality Assurance: The packaging highlights natural extracts, cruelty-free, paraben-free, and sulphate-free formulation claims.",
    "highlights": [
      "Key Ingredients: Formulated with wood pressed seabuckthorn, almond, walnut, and coconut",
      "Product Design: The face serum comes in a compact roll-on bottle with a metallic gold",
      "Skin Feel and Application: It is designed to be gently massaged onto clean skin and used daily in",
      "Skin Type Suitability: The serum is labelled suitable for all skin types."
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": true,
    "newArrival": true,
    "idealFor": "All Skin Types; Daily Morning And Night Use",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Wood-Pressed Sea Buckthorn, Almond, Walnut & Coconut Oils",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "8 Ml",
        "price": 440,
        "mrp": 500,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Key Ingredients",
        "content": "Formulated with wood pressed seabuckthorn, almond, walnut, and coconut oils."
      },
      {
        "title": "Product Design",
        "content": "The face serum comes in a compact roll-on bottle with a metallic gold cap."
      },
      {
        "title": "Skin Feel and Application",
        "content": "It is designed to be gently massaged onto clean skin and used daily in the morning and at night."
      },
      {
        "title": "Skin Type Suitability",
        "content": "The serum is labelled suitable for all skin types."
      },
      {
        "title": "Beauty Essential",
        "content": "The formula is presented as rich in antioxidants and vitamins to nourish and hydrate the skin."
      },
      {
        "title": "Quality Assurance",
        "content": "The packaging highlights natural extracts, cruelty-free, paraben-free, and sulphate-free formulation claims."
      }
    ]
  },
  {
    "slug": "jains-prakrutik-freeze-dried-jamun-fruit-snacks-pack-of-2",
    "name": "Jain's Prakrutik Freeze Dried Jamun Fruit Snacks Pack Of 2",
    "category": "fruit-snacks",
    "price": 310,
    "mrp": 320,
    "size": "18gm + 18gm",
    "images": [
      "/uploads/products/jains-prakrutik-freeze-dried-jamun-fruit-snacks-pack-of-2/image-1.png",
      "/uploads/products/jains-prakrutik-freeze-dried-jamun-fruit-snacks-pack-of-2/image-2.jpg",
      "/uploads/products/jains-prakrutik-freeze-dried-jamun-fruit-snacks-pack-of-2/image-3.jpg"
    ],
    "description": "Quality Ingredients: The pack identifies these snacks as made from 100 percent natural jamun fruit. Product Design: Freeze drying removes moisture while retaining the fruit's shape and creating a crunchy snack texture. Taste & Experience: These black jamun fruit snacks offer a crisp and convenient way to enjoy the fruit. Dietary Suitability: The packaging states that the product contains no added sugar, no added preservatives and is gluten free. Versatile Occasion: The resealable stand-up pouch makes the snacks suitable for convenient everyday enjoyment.",
    "highlights": [
      "Quality Ingredients: The pack identifies these snacks as made from 100 percent natural jamu",
      "Product Design: Freeze drying removes moisture while retaining the fruit's shape and c",
      "Taste & Experience: These black jamun fruit snacks offer a crisp and convenient way to enj",
      "Dietary Suitability: The packaging states that the product contains no added sugar, no adde"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": false,
    "newArrival": true,
    "idealFor": "Healthy On-The-Go Snacking; Kids And Adults",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "100% Jamun (Freeze-Dried)",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "18gm + 18gm",
        "price": 310,
        "mrp": 320,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Quality Ingredients",
        "content": "The pack identifies these snacks as made from 100 percent natural jamun fruit."
      },
      {
        "title": "Product Design",
        "content": "Freeze drying removes moisture while retaining the fruit's shape and creating a crunchy snack texture."
      },
      {
        "title": "Taste & Experience",
        "content": "These black jamun fruit snacks offer a crisp and convenient way to enjoy the fruit."
      },
      {
        "title": "Dietary Suitability",
        "content": "The packaging states that the product contains no added sugar, no added preservatives and is gluten free."
      },
      {
        "title": "Versatile Occasion",
        "content": "The resealable stand-up pouch makes the snacks suitable for convenient everyday enjoyment."
      }
    ]
  },
  {
    "slug": "jains-prakrutik-seabuckthorn-face-serum-and-coconut-oil-pack-of",
    "name": "Jain's Prakrutik Seabuckthorn Face Serum And Coconut Oil Pack Of 2 Combo",
    "category": "sea-buckthorn",
    "price": 520,
    "mrp": 600,
    "size": "8 Ml + 100 Ml",
    "images": [
      "/uploads/products/jains-prakrutik-seabuckthorn-face-serum-and-coconut-oil-pack-of/image-1.png",
      "/uploads/products/jains-prakrutik-seabuckthorn-face-serum-and-coconut-oil-pack-of/image-2.png",
      "/uploads/products/jains-prakrutik-seabuckthorn-face-serum-and-coconut-oil-pack-of/image-3.png",
      "/uploads/products/jains-prakrutik-seabuckthorn-face-serum-and-coconut-oil-pack-of/image-4.png"
    ],
    "description": "Key Ingredients: Formulated with wood pressed seabuckthorn, almond, walnut, and coconut oils. Product Design: The face serum comes in a compact roll-on bottle with a metallic gold cap. Skin Feel and Application: It is designed to be gently massaged onto clean skin and used daily in the morning and at night. Skin Type Suitability: The serum is labelled suitable for all skin types. Beauty Essential: The formula is presented as rich in antioxidants and vitamins to nourish and hydrate the skin. Quality Assurance: The packaging highlights natural extracts, cruelty-free, paraben-free, and sulphate-free formulation claims.",
    "highlights": [
      "Key Ingredients: Formulated with wood pressed seabuckthorn, almond, walnut, and coconut",
      "Product Design: The face serum comes in a compact roll-on bottle with a metallic gold",
      "Skin Feel and Application: It is designed to be gently massaged onto clean skin and used daily in",
      "Skin Type Suitability: The serum is labelled suitable for all skin types."
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": false,
    "newArrival": false,
    "idealFor": "Skin And Hair Care; Daily Use",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Wood-Pressed Sea Buckthorn, Almond, Walnut & Coconut Oils + 100ml Companion Oil (See Image), 12 Raw Herbs With Sea Buckthorn.",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "8 Ml + 100 Ml",
        "price": 520,
        "mrp": 600,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Key Ingredients",
        "content": "Formulated with wood pressed seabuckthorn, almond, walnut, and coconut oils."
      },
      {
        "title": "Product Design",
        "content": "The face serum comes in a compact roll-on bottle with a metallic gold cap."
      },
      {
        "title": "Skin Feel and Application",
        "content": "It is designed to be gently massaged onto clean skin and used daily in the morning and at night."
      },
      {
        "title": "Skin Type Suitability",
        "content": "The serum is labelled suitable for all skin types."
      },
      {
        "title": "Beauty Essential",
        "content": "The formula is presented as rich in antioxidants and vitamins to nourish and hydrate the skin."
      },
      {
        "title": "Quality Assurance",
        "content": "The packaging highlights natural extracts, cruelty-free, paraben-free, and sulphate-free formulation claims."
      }
    ]
  },
  {
    "slug": "detox-capsules",
    "name": "Detox Capsules",
    "category": "food-supplements",
    "price": 500,
    "mrp": 550,
    "size": "60 Capsules",
    "images": [
      "/uploads/products/detox-capsules/image-1.png",
      "/uploads/products/detox-capsules/image-2.jpg",
      "/uploads/products/detox-capsules/image-3.png"
    ],
    "description": "Product Design: The product is presented in a compact jar with a gold-tone screw-top lid and a printed label. Product Form: The jar contains green capsules displayed prominently on the front label. Label Details: The packaging identifies the product as Detox Capsules and features the phrases Better Digestion and Overall Wellness. User Experience: The convenient jar format is designed for organised storage and everyday handling.",
    "highlights": [
      "Product Design: The product is presented in a compact jar with a gold-tone screw-top l",
      "Product Form: The jar contains green capsules displayed prominently on the front lab",
      "Label Details: The packaging identifies the product as Detox Capsules and features th",
      "User Experience: The convenient jar format is designed for organised storage and everyd"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": false,
    "newArrival": false,
    "idealFor": "Better Digestion And Overall Wellness",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Herbal Detox Blend (Green Capsules)",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "60 Capsules",
        "price": 500,
        "mrp": 550,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Product Design",
        "content": "The product is presented in a compact jar with a gold-tone screw-top lid and a printed label."
      },
      {
        "title": "Product Form",
        "content": "The jar contains green capsules displayed prominently on the front label."
      },
      {
        "title": "Label Details",
        "content": "The packaging identifies the product as Detox Capsules and features the phrases Better Digestion and Overall Wellness."
      },
      {
        "title": "User Experience",
        "content": "The convenient jar format is designed for organised storage and everyday handling."
      }
    ]
  },
  {
    "slug": "sea-buckthorn-dehydrated-powder",
    "name": "Sea Buckthorn Dehydrated Powder",
    "category": "sea-buckthorn",
    "price": 650,
    "mrp": 750,
    "size": "75 Gram",
    "images": [
      "/uploads/products/sea-buckthorn-dehydrated-powder/image-1.png",
      "/uploads/products/sea-buckthorn-dehydrated-powder/image-2.png",
      "/uploads/products/sea-buckthorn-dehydrated-powder/image-3.jpg"
    ],
    "description": "Quality Ingredients: The jar contains sea buckthorn dehydrated powder as identified on the front label. Product Design: The powder is packed in a compact transparent jar with a bright yellow screw-top lid. Taste & Experience: The fine orange-coloured powder is presented as a convenient superfood ingredient. Versatile Occasion: It can be added to everyday food and beverage preparations as desired. Hygiene & Standards: The product is packaged in a labelled container designed for convenient storage. Daily Essential: Its easy-to-store jar format makes it suitable for regular kitchen use.",
    "highlights": [
      "Quality Ingredients: The jar contains sea buckthorn dehydrated powder as identified on the",
      "Product Design: The powder is packed in a compact transparent jar with a bright yellow",
      "Taste & Experience: The fine orange-coloured powder is presented as a convenient superfood",
      "Versatile Occasion: It can be added to everyday food and beverage preparations as desired."
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": true,
    "newArrival": true,
    "idealFor": "Adding To Smoothies, Juices And Daily Nutrition Routines",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "100% Sea Buckthorn Fruit Powder",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "75 Gram",
        "price": 650,
        "mrp": 750,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Quality Ingredients",
        "content": "The jar contains sea buckthorn dehydrated powder as identified on the front label."
      },
      {
        "title": "Product Design",
        "content": "The powder is packed in a compact transparent jar with a bright yellow screw-top lid."
      },
      {
        "title": "Taste & Experience",
        "content": "The fine orange-coloured powder is presented as a convenient superfood ingredient."
      },
      {
        "title": "Versatile Occasion",
        "content": "It can be added to everyday food and beverage preparations as desired."
      },
      {
        "title": "Hygiene & Standards",
        "content": "The product is packaged in a labelled container designed for convenient storage."
      },
      {
        "title": "Daily Essential",
        "content": "Its easy-to-store jar format makes it suitable for regular kitchen use."
      }
    ]
  },
  {
    "slug": "himalayan-berry-sea-buckthorn-health-supplement",
    "name": "Himalayan Berry Sea Buckthorn Health Supplement",
    "category": "sea-buckthorn",
    "price": 500,
    "mrp": 550,
    "size": "90 Gram",
    "images": [
      "/uploads/products/himalayan-berry-sea-buckthorn-health-supplement/image-1.jpeg",
      "/uploads/products/himalayan-berry-sea-buckthorn-health-supplement/image-2.png",
      "/uploads/products/himalayan-berry-sea-buckthorn-health-supplement/image-3.png",
      "/uploads/products/himalayan-berry-sea-buckthorn-health-supplement/image-4.jpg",
      "/uploads/products/himalayan-berry-sea-buckthorn-health-supplement/image-5.jpg"
    ],
    "description": "Quality Ingredients: The pack features sea buckthorn, also presented as Himalayan berry, as its highlighted natural ingredient. Product Design: The product comes in a compact stand-up pouch with a metallic finish and a vibrant sea buckthorn themed design. Taste & Experience: The packaging presents sea buckthorn as a nutrient-rich super fruit with omega 3, 6 and 9, vitamin C and beta-carotene. Dietary Suitability: The front label highlights immunity support, natural beauty and collagen-building benefits. Variety & Options: The pouch prominently identifies the product as a sea buckthorn health offering from Himalayan berry. Daily Essential: The product is positioned on the pack as a convenient wellness choice for supporting everyday health.",
    "highlights": [
      "Quality Ingredients: The pack features sea buckthorn, also presented as Himalayan berry, as",
      "Product Design: The product comes in a compact stand-up pouch with a metallic finish a",
      "Taste & Experience: The packaging presents sea buckthorn as a nutrient-rich super fruit wi",
      "Dietary Suitability: The front label highlights immunity support, natural beauty and collag"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": false,
    "newArrival": false,
    "idealFor": "Immunity And Daily Nutrition Support",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Sea Buckthorn (Himalayan Berry)",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "90 Gram",
        "price": 500,
        "mrp": 550,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Quality Ingredients",
        "content": "The pack features sea buckthorn, also presented as Himalayan berry, as its highlighted natural ingredient."
      },
      {
        "title": "Product Design",
        "content": "The product comes in a compact stand-up pouch with a metallic finish and a vibrant sea buckthorn themed design."
      },
      {
        "title": "Taste & Experience",
        "content": "The packaging presents sea buckthorn as a nutrient-rich super fruit with omega 3, 6 and 9, vitamin C and beta-carotene."
      },
      {
        "title": "Dietary Suitability",
        "content": "The front label highlights immunity support, natural beauty and collagen-building benefits."
      },
      {
        "title": "Variety & Options",
        "content": "The pouch prominently identifies the product as a sea buckthorn health offering from Himalayan berry."
      },
      {
        "title": "Daily Essential",
        "content": "The product is positioned on the pack as a convenient wellness choice for supporting everyday health."
      }
    ]
  },
  {
    "slug": "jains-pure-golden-gravy-premix-100-g-pack-of-2",
    "name": "Jain's Pure Golden Gravy Premix 100 G Pack Of 2",
    "category": "jain-premix-gravy",
    "price": 390,
    "mrp": 400,
    "size": "100 Gram X2",
    "images": [
      "/uploads/products/jains-pure-golden-gravy-premix-100-g-pack-of-2/image-1.png",
      "/uploads/products/jains-pure-golden-gravy-premix-100-g-pack-of-2/image-2.png",
      "/uploads/products/jains-pure-golden-gravy-premix-100-g-pack-of-2/image-3.png",
      "/uploads/products/jains-pure-golden-gravy-premix-100-g-pack-of-2/image-4.png"
    ],
    "description": "Product Design: Jain's Pure Jain Golden Gravy Premix comes in a stand-up resealable pouch with a vibrant food illustration on the front. Quality Ingredients: The pack presents the product as a Pure Jain gravy premix with ingredient imagery displayed on the label. Taste & Experience: The golden gravy presentation features a rich orange-yellow colour and visible garnishing for an appetising serving experience. Dietary Suitability: The packaging prominently identifies the product as Pure Jain and displays a vegetarian symbol. Versatile Occasion: This gravy preparation mix is suited for creating a flavourful accompaniment for everyday meals and special servings. Variety & Options: The pouch contains 100 grams of Golden Gravy Premix for convenient kitchen use.",
    "highlights": [
      "Product Design: Jain's Pure Jain Golden Gravy Premix comes in a stand-up resealable po",
      "Quality Ingredients: The pack presents the product as a Pure Jain gravy premix with ingredi",
      "Taste & Experience: The golden gravy presentation features a rich orange-yellow colour and",
      "Dietary Suitability: The packaging prominently identifies the product as Pure Jain and disp"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": false,
    "newArrival": false,
    "idealFor": "Jain Diet Followers; Quick Curry/Sabzi Preparation",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Turmeric Powder, Coriander Powder, Cumin Seeds Powder, Himalayan Pink Salt, Ginger Powder, Fenugreek Leaf Powder, Cinnamon Powder",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "100 Gram X2",
        "price": 390,
        "mrp": 400,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Product Design",
        "content": "Jain's Pure Jain Golden Gravy Premix comes in a stand-up resealable pouch with a vibrant food illustration on the front."
      },
      {
        "title": "Quality Ingredients",
        "content": "The pack presents the product as a Pure Jain gravy premix with ingredient imagery displayed on the label."
      },
      {
        "title": "Taste & Experience",
        "content": "The golden gravy presentation features a rich orange-yellow colour and visible garnishing for an appetising serving experience."
      },
      {
        "title": "Dietary Suitability",
        "content": "The packaging prominently identifies the product as Pure Jain and displays a vegetarian symbol."
      },
      {
        "title": "Versatile Occasion",
        "content": "This gravy preparation mix is suited for creating a flavourful accompaniment for everyday meals and special servings."
      },
      {
        "title": "Variety & Options",
        "content": "The pouch contains 100 grams of Golden Gravy Premix for convenient kitchen use."
      }
    ]
  },
  {
    "slug": "b12-plus-natural-dietary-supplement-tablets",
    "name": "B12 Plus Natural Dietary Supplement Tablets",
    "category": "food-supplements",
    "price": 399,
    "mrp": 449,
    "size": "120 Tablets",
    "images": [
      "/uploads/products/b12-plus-natural-dietary-supplement-tablets/image-1.png",
      "/uploads/products/b12-plus-natural-dietary-supplement-tablets/image-2.png",
      "/uploads/products/b12-plus-natural-dietary-supplement-tablets/image-3.png",
      "/uploads/products/b12-plus-natural-dietary-supplement-tablets/image-4.png"
    ],
    "description": "Product Design: The supplement is packed in a compact jar with a secure white screw cap and a clearly labelled front panel. Premium Quality: The label identifies the product as B12 Plus tablets and a natural dietary supplement. User Experience: The jar format is convenient for storing and accessing the tablets. Variety & Options: The pack visibly contains 120 tablets and displays a 500 mg specification. Lifestyle Essential: The product is presented as Nature's Green Fuel with a naturally strong nerves statement on the label.",
    "highlights": [
      "Product Design: The supplement is packed in a compact jar with a secure white screw ca",
      "Premium Quality: The label identifies the product as B12 Plus tablets and a natural die",
      "User Experience: The jar format is convenient for storing and accessing the tablets.",
      "Variety & Options: The pack visibly contains 120 tablets and displays a 500 mg specificat"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": false,
    "newArrival": true,
    "idealFor": "Energy Support And Vitamin B12 Deficiency (Vegetarians)",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Vitamin B12",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "120 Tablets",
        "price": 399,
        "mrp": 449,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Product Design",
        "content": "The supplement is packed in a compact jar with a secure white screw cap and a clearly labelled front panel."
      },
      {
        "title": "Premium Quality",
        "content": "The label identifies the product as B12 Plus tablets and a natural dietary supplement."
      },
      {
        "title": "User Experience",
        "content": "The jar format is convenient for storing and accessing the tablets."
      },
      {
        "title": "Variety & Options",
        "content": "The pack visibly contains 120 tablets and displays a 500 mg specification."
      },
      {
        "title": "Lifestyle Essential",
        "content": "The product is presented as Nature's Green Fuel with a naturally strong nerves statement on the label."
      }
    ]
  },
  {
    "slug": "wood-pressed-flaxseed-oil",
    "name": "Wood-Pressed Flaxseed Oil",
    "category": "wood-pressed-oil",
    "price": 350,
    "mrp": 400,
    "size": "100 Ml",
    "images": [
      "/uploads/products/wood-pressed-flaxseed-oil/image-1.png",
      "/uploads/products/wood-pressed-flaxseed-oil/image-2.jpg",
      "/uploads/products/wood-pressed-flaxseed-oil/image-3.jpg",
      "/uploads/products/wood-pressed-flaxseed-oil/image-4.jpg"
    ],
    "description": "Product Design: The flaxseed oil is presented in a clear, compact bottle with a secure screw cap. Quality Ingredients: The front label identifies the product as wood-pressed flaxseed oil. Taste & Experience: The oil has a naturally deep amber appearance visible through the bottle. Hygiene & Standards: The sealed bottle and labelled packaging offer a neat format for storage and handling. Versatile Occasion: This bottled cooking oil is suitable for keeping in the kitchen pantry. Daily Essential: The compact bottle design makes it a convenient addition to everyday kitchen essentials.",
    "highlights": [
      "Product Design: The flaxseed oil is presented in a clear, compact bottle with a secure",
      "Quality Ingredients: The front label identifies the product as wood-pressed flaxseed oil.",
      "Taste & Experience: The oil has a naturally deep amber appearance visible through the bott",
      "Hygiene & Standards: The sealed bottle and labelled packaging offer a neat format for stora"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": false,
    "newArrival": true,
    "idealFor": "Cooking",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Flaxseed Oil",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "100 Ml",
        "price": 350,
        "mrp": 400,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Product Design",
        "content": "The flaxseed oil is presented in a clear, compact bottle with a secure screw cap."
      },
      {
        "title": "Quality Ingredients",
        "content": "The front label identifies the product as wood-pressed flaxseed oil."
      },
      {
        "title": "Taste & Experience",
        "content": "The oil has a naturally deep amber appearance visible through the bottle."
      },
      {
        "title": "Hygiene & Standards",
        "content": "The sealed bottle and labelled packaging offer a neat format for storage and handling."
      },
      {
        "title": "Versatile Occasion",
        "content": "This bottled cooking oil is suitable for keeping in the kitchen pantry."
      },
      {
        "title": "Daily Essential",
        "content": "The compact bottle design makes it a convenient addition to everyday kitchen essentials."
      }
    ]
  },
  {
    "slug": "faris-herbalik-moringa-tablets",
    "name": "Faris Herbalik Moringa Tablets",
    "category": "food-supplements",
    "price": 399,
    "mrp": 449,
    "size": "120 Tablets",
    "images": [
      "/uploads/products/faris-herbalik-moringa-tablets/image-1.jpg",
      "/uploads/products/faris-herbalik-moringa-tablets/image-2.png",
      "/uploads/products/faris-herbalik-moringa-tablets/image-3.jpg",
      "/uploads/products/faris-herbalik-moringa-tablets/image-4.png"
    ],
    "description": "Product Design: The product comes in a compact transparent jar with a secure white screw-top lid and a clearly labelled design. Product Type: The label identifies these as moringa tablets and a natural dietary supplement. Variety & Options: The jar visibly contains 120 tablets. Lifestyle Essential: The supplement is presented for everyday wellness use as stated on the label.",
    "highlights": [
      "Product Design: The product comes in a compact transparent jar with a secure white scr",
      "Product Type: The label identifies these as moringa tablets and a natural dietary su",
      "Variety & Options: The jar visibly contains 120 tablets.",
      "Lifestyle Essential: The supplement is presented for everyday wellness use as stated on the"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": true,
    "newArrival": true,
    "idealFor": "Daily Wellness And Nutrition Support",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Moringa",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "120 Tablets",
        "price": 399,
        "mrp": 449,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Product Design",
        "content": "The product comes in a compact transparent jar with a secure white screw-top lid and a clearly labelled design."
      },
      {
        "title": "Product Type",
        "content": "The label identifies these as moringa tablets and a natural dietary supplement."
      },
      {
        "title": "Variety & Options",
        "content": "The jar visibly contains 120 tablets."
      },
      {
        "title": "Lifestyle Essential",
        "content": "The supplement is presented for everyday wellness use as stated on the label."
      }
    ]
  },
  {
    "slug": "moringa-nutrition-powder",
    "name": "Moringa Nutrition Powder",
    "category": "food-supplements",
    "price": 500,
    "mrp": 550,
    "size": "100 Gram",
    "images": [
      "/uploads/products/moringa-nutrition-powder/image-1.png",
      "/uploads/products/moringa-nutrition-powder/image-2.jpg",
      "/uploads/products/moringa-nutrition-powder/image-3.png"
    ],
    "description": "Product Design: The product comes in a resealable stand-up pouch with a green and brown design featuring moringa imagery. Quality Ingredients: The packaging highlights moringa along with vitamins and minerals as part of its nutritional positioning. Taste & Experience: The powder format is presented as a convenient addition to everyday nutrition routines. Dietary Suitability: The front label describes the product as a nutrition powder and highlights omega 3, 6 and 9 along with vitamin and mineral content. Versatile Occasion: The pack positions it for regular wellness use and daily health support. Variety & Options: The pouch displays the product as a moringa-based superfood nutrition option.",
    "highlights": [
      "Product Design: The product comes in a resealable stand-up pouch with a green and brow",
      "Quality Ingredients: The packaging highlights moringa along with vitamins and minerals as p",
      "Taste & Experience: The powder format is presented as a convenient addition to everyday nu",
      "Dietary Suitability: The front label describes the product as a nutrition powder and highli"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": false,
    "newArrival": false,
    "idealFor": "Daily Wellness And Nutrition Support",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Moringa, Vitamins, Minerals, Omega 3, 6 & 9",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "100 Gram",
        "price": 500,
        "mrp": 550,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Product Design",
        "content": "The product comes in a resealable stand-up pouch with a green and brown design featuring moringa imagery."
      },
      {
        "title": "Quality Ingredients",
        "content": "The packaging highlights moringa along with vitamins and minerals as part of its nutritional positioning."
      },
      {
        "title": "Taste & Experience",
        "content": "The powder format is presented as a convenient addition to everyday nutrition routines."
      },
      {
        "title": "Dietary Suitability",
        "content": "The front label describes the product as a nutrition powder and highlights omega 3, 6 and 9 along with vitamin and mineral content."
      },
      {
        "title": "Versatile Occasion",
        "content": "The pack positions it for regular wellness use and daily health support."
      },
      {
        "title": "Variety & Options",
        "content": "The pouch displays the product as a moringa-based superfood nutrition option."
      }
    ]
  },
  {
    "slug": "jains-prakrutik-natural-hair-care-combo-pack-of-4",
    "name": "Jain's Prakrutik Natural Hair Care Combo Pack Of 4",
    "category": "hair-skin-care",
    "price": 1400,
    "mrp": 1699,
    "size": "230 Gram",
    "images": [
      "/uploads/products/jains-prakrutik-natural-hair-care-combo-pack-of-4/image-1.jpg",
      "/uploads/products/jains-prakrutik-natural-hair-care-combo-pack-of-4/image-2.jpg",
      "/uploads/products/jains-prakrutik-natural-hair-care-combo-pack-of-4/image-3.png",
      "/uploads/products/jains-prakrutik-natural-hair-care-combo-pack-of-4/image-4.png"
    ],
    "description": "Product Design: This combo features a coordinated selection of Jain's Prakrutic hair and wellness products presented in individual bottles and jars. Key Ingredients: The packaging highlights wood-pressed virgin coconut oil, ro herbs, sea buckthorn, cow ghee and wheatgrass. Skin Feel & Application: The set includes hair oil and a serum in dropper-style bottles for convenient application. Versatile Occasion: It is presented as a complete personal-care routine for everyday hair and self-care needs. Tested & Safe: The product artwork prominently describes the ingredients as natural and shows plant-based imagery throughout. Beauty Essential: With hair oil, tablets and serum included, this combo brings multiple personal-care products together in one set.",
    "highlights": [
      "Product Design: This combo features a coordinated selection of Jain's Prakrutic hair a",
      "Key Ingredients: The packaging highlights wood-pressed virgin coconut oil, ro herbs, se",
      "Skin Feel & Application: The set includes hair oil and a serum in dropper-style bottles for con",
      "Versatile Occasion: It is presented as a complete personal-care routine for everyday hair"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": false,
    "newArrival": false,
    "idealFor": "Hair Care And Wellness Routine",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Wood-Pressed Virgin Coconut Oil, Herbs, Sea Buckthorn, Cow Ghee, Wheatgrass",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "230 Gram",
        "price": 1400,
        "mrp": 1699,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Product Design",
        "content": "This combo features a coordinated selection of Jain's Prakrutic hair and wellness products presented in individual bottles and jars."
      },
      {
        "title": "Key Ingredients",
        "content": "The packaging highlights wood-pressed virgin coconut oil, ro herbs, sea buckthorn, cow ghee and wheatgrass."
      },
      {
        "title": "Skin Feel & Application",
        "content": "The set includes hair oil and a serum in dropper-style bottles for convenient application."
      },
      {
        "title": "Versatile Occasion",
        "content": "It is presented as a complete personal-care routine for everyday hair and self-care needs."
      },
      {
        "title": "Tested & Safe",
        "content": "The product artwork prominently describes the ingredients as natural and shows plant-based imagery throughout."
      },
      {
        "title": "Beauty Essential",
        "content": "With hair oil, tablets and serum included, this combo brings multiple personal-care products together in one set."
      }
    ]
  },
  {
    "slug": "a2-gir-cow-ghee",
    "name": "A2 Gir Cow Ghee",
    "category": "ghee",
    "price": 1699,
    "mrp": 1899,
    "size": "500 Ml",
    "images": [
      "/uploads/products/a2-gir-cow-ghee/image-1.png",
      "/uploads/products/a2-gir-cow-ghee/image-2.png",
      "/uploads/products/a2-gir-cow-ghee/image-3.png",
      "/uploads/products/a2-gir-cow-ghee/image-4.png",
      "/uploads/products/a2-gir-cow-ghee/image-5.png",
      "/uploads/products/a2-gir-cow-ghee/image-6.png",
      "/uploads/products/a2-gir-cow-ghee/image-7.png"
    ],
    "description": "Product Design: The ghee is packed in a transparent jar with a secure screw-top lid and a clearly displayed product label. Quality Ingredients: The label identifies the product as A2 Gir Cow Ghee. Taste & Experience: The ghee has a rich golden appearance visible through the jar. Versatile Occasion: This jar is suitable for keeping ghee conveniently accessible in the kitchen. Hygiene & Standards: The sealed jar packaging helps keep the product covered during storage. Daily Essential: The 1 kg pack provides a practical quantity for regular household use.",
    "highlights": [
      "Product Design: The ghee is packed in a transparent jar with a secure screw-top lid an",
      "Quality Ingredients: The label identifies the product as A2 Gir Cow Ghee.",
      "Taste & Experience: The ghee has a rich golden appearance visible through the jar.",
      "Versatile Occasion: This jar is suitable for keeping ghee conveniently accessible in the k"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": true,
    "newArrival": true,
    "idealFor": "Cooking, Tadka, Rotis And Daily Nutrition",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "100% A2 Gir Cow Ghee",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "500 Ml",
        "price": 1699,
        "mrp": 1899,
        "packOf": 1
      },
      {
        "size": "1 Litre",
        "price": 3299,
        "mrp": 3699,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Product Design",
        "content": "The ghee is packed in a transparent jar with a secure screw-top lid and a clearly displayed product label."
      },
      {
        "title": "Quality Ingredients",
        "content": "The label identifies the product as A2 Gir Cow Ghee."
      },
      {
        "title": "Taste & Experience",
        "content": "The ghee has a rich golden appearance visible through the jar."
      },
      {
        "title": "Versatile Occasion",
        "content": "This jar is suitable for keeping ghee conveniently accessible in the kitchen."
      },
      {
        "title": "Hygiene & Standards",
        "content": "The sealed jar packaging helps keep the product covered during storage."
      },
      {
        "title": "Daily Essential",
        "content": "The 1 kg pack provides a practical quantity for regular household use."
      }
    ]
  },
  {
    "slug": "desi-baval-magical-seeds-dietary-supplement-tablets",
    "name": "Desi Baval Magical Seeds Dietary Supplement Tablets",
    "category": "food-supplements",
    "price": 299,
    "mrp": 350,
    "size": "120 Tablets",
    "images": [
      "/uploads/products/desi-baval-magical-seeds-dietary-supplement-tablets/image-1.png",
      "/uploads/products/desi-baval-magical-seeds-dietary-supplement-tablets/image-2.png",
      "/uploads/products/desi-baval-magical-seeds-dietary-supplement-tablets/image-3.jpg",
      "/uploads/products/desi-baval-magical-seeds-dietary-supplement-tablets/image-4.png"
    ],
    "description": "Product Design: Desi Baval tablets are presented in a compact jar with a secure light-coloured screw cap. Product Details: The label identifies the product as a natural dietary supplement made with magical seeds. Intended Use: The packaging states that the tablets are for pain relief. Pack Size: The jar contains 120 tablets with a labelled strength of 500 mg. Brand Presentation: The product is presented under the name Jain Prakritik with the tagline Prakriti Thi Swasthya Taraf.",
    "highlights": [
      "Product Design: Desi Baval tablets are presented in a compact jar with a secure light-",
      "Product Details: The label identifies the product as a natural dietary supplement made",
      "Intended Use: The packaging states that the tablets are for pain relief.",
      "Pack Size: The jar contains 120 tablets with a labelled strength of 500 mg."
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": false,
    "newArrival": false,
    "idealFor": "Pain Relief",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Magical Seeds (Baval)",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "120 Tablets",
        "price": 299,
        "mrp": 350,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Product Design",
        "content": "Desi Baval tablets are presented in a compact jar with a secure light-coloured screw cap."
      },
      {
        "title": "Product Details",
        "content": "The label identifies the product as a natural dietary supplement made with magical seeds."
      },
      {
        "title": "Intended Use",
        "content": "The packaging states that the tablets are for pain relief."
      },
      {
        "title": "Pack Size",
        "content": "The jar contains 120 tablets with a labelled strength of 500 mg."
      },
      {
        "title": "Brand Presentation",
        "content": "The product is presented under the name Jain Prakritik with the tagline Prakriti Thi Swasthya Taraf."
      }
    ]
  },
  {
    "slug": "detox-powder-natural-dietary-supplement-pack-of-2",
    "name": "Detox Powder Natural Dietary Supplement Pack Of 2",
    "category": "food-supplements",
    "price": 449,
    "mrp": 600,
    "size": "100 Gram X2",
    "images": [
      "/uploads/products/detox-powder-natural-dietary-supplement-pack-of-2/image-1.png",
      "/uploads/products/detox-powder-natural-dietary-supplement-pack-of-2/image-2.jpg",
      "/uploads/products/detox-powder-natural-dietary-supplement-pack-of-2/image-3.png"
    ],
    "description": "Product Type: The product is a packaged detox powder identified as a natural dietary supplement. Product Design: It comes in a compact green and silver foil pouch with botanical artwork and a digestive-system illustration. Packaging: The resealable-style pouch is designed for convenient storage and handling. Product Information: The front label prominently displays the Detox Powder name along with supplement-related details. Ideal For: The product is suited for consumers looking for a packaged dietary supplement option.",
    "highlights": [
      "Product Type: The product is a packaged detox powder identified as a natural dietary",
      "Product Design: It comes in a compact green and silver foil pouch with botanical artwo",
      "Packaging: The resealable-style pouch is designed for convenient storage and hand",
      "Product Information: The front label prominently displays the Detox Powder name along with"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": true,
    "newArrival": false,
    "idealFor": "Digestive Wellness And Body Detox",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Herbal Detox Blend (Natural)",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "100 Gram X2",
        "price": 449,
        "mrp": 600,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Product Type",
        "content": "The product is a packaged detox powder identified as a natural dietary supplement."
      },
      {
        "title": "Product Design",
        "content": "It comes in a compact green and silver foil pouch with botanical artwork and a digestive-system illustration."
      },
      {
        "title": "Packaging",
        "content": "The resealable-style pouch is designed for convenient storage and handling."
      },
      {
        "title": "Product Information",
        "content": "The front label prominently displays the Detox Powder name along with supplement-related details."
      },
      {
        "title": "Ideal For",
        "content": "The product is suited for consumers looking for a packaged dietary supplement option."
      }
    ]
  },
  {
    "slug": "sanjivani-ras-gau-health-tonic",
    "name": "Sanjivani Ras Gau Health Tonic",
    "category": "gir-cow-products",
    "price": 299,
    "mrp": 299,
    "size": "500 Ml",
    "images": [
      "/uploads/products/sanjivani-ras-gau-health-tonic/image-1.png",
      "/uploads/products/sanjivani-ras-gau-health-tonic/image-2.png",
      "/uploads/products/sanjivani-ras-gau-health-tonic/image-3.png",
      "/uploads/products/sanjivani-ras-gau-health-tonic/image-4.jpg",
      "/uploads/products/sanjivani-ras-gau-health-tonic/image-5.jpg"
    ],
    "description": "Product Design: Sanjivani Ras is presented in a transparent bottle with a secure yellow screw cap and a clearly printed product label. Product Form: The product contains a brown liquid formulation suitable for use as a tonic. Key Features: The label highlights body detox and immunity booster benefits. Strength Support: The packaging describes it as a fitness and strength enhancing tonic. Quality Assurance: The label identifies Sheelajit's main compound and displays gold and silver values. Ideal For: Sanjivani Ras is positioned for consumers seeking a wellness tonic focused on fitness and strength support.",
    "highlights": [
      "Product Design: Sanjivani Ras is presented in a transparent bottle with a secure yello",
      "Product Form: The product contains a brown liquid formulation suitable for use as a",
      "Key Features: The label highlights body detox and immunity booster benefits.",
      "Strength Support: The packaging describes it as a fitness and strength enhancing tonic."
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": true,
    "newArrival": false,
    "idealFor": "Wellness Tonic For Fitness And Strength",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Bos Indicus Urina",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "500 Ml",
        "price": 299,
        "mrp": 299,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Product Design",
        "content": "Sanjivani Ras is presented in a transparent bottle with a secure yellow screw cap and a clearly printed product label."
      },
      {
        "title": "Product Form",
        "content": "The product contains a brown liquid formulation suitable for use as a tonic."
      },
      {
        "title": "Key Features",
        "content": "The label highlights body detox and immunity booster benefits."
      },
      {
        "title": "Strength Support",
        "content": "The packaging describes it as a fitness and strength enhancing tonic."
      },
      {
        "title": "Quality Assurance",
        "content": "The label identifies Sheelajit's main compound and displays gold and silver values."
      },
      {
        "title": "Ideal For",
        "content": "Sanjivani Ras is positioned for consumers seeking a wellness tonic focused on fitness and strength support."
      }
    ]
  },
  {
    "slug": "jains-prakrutik-natural-vegan-omega-3-6-and-9-supplement",
    "name": "Jain's Prakrutik Natural Vegan Omega 3 6 And 9 Supplement",
    "category": "food-supplements",
    "price": 549,
    "mrp": 599,
    "size": "30 Ml",
    "images": [
      "/uploads/products/jains-prakrutik-natural-vegan-omega-3-6-and-9-supplement/image-1.png",
      "/uploads/products/jains-prakrutik-natural-vegan-omega-3-6-and-9-supplement/image-2.png",
      "/uploads/products/jains-prakrutik-natural-vegan-omega-3-6-and-9-supplement/image-3.png"
    ],
    "description": "Product Design: The dietary supplement comes in an amber-coloured bottle with a dropper-style cap for convenient handling. Quality Ingredients: The label identifies the product as a natural vegan Omega 3, 6 and 9 supplement. Taste & Experience: The liquid formula is presented in a compact bottle designed for easy dispensing. Dietary Suitability: The packaging prominently identifies the supplement as vegan and fish oil free. Versatile Occasion: The compact bottle is suitable for keeping in a personal wellness routine at home or while travelling. Daily Essential: The front label highlights the product for heart, brain and immunity wellness support.",
    "highlights": [
      "Product Design: The dietary supplement comes in an amber-coloured bottle with a droppe",
      "Quality Ingredients: The label identifies the product as a natural vegan Omega 3, 6 and 9 s",
      "Taste & Experience: The liquid formula is presented in a compact bottle designed for easy",
      "Dietary Suitability: The packaging prominently identifies the supplement as vegan and fish"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": false,
    "newArrival": true,
    "idealFor": "Heart, Brain And Joint Health; Vegetarians And Vegans",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Vegan Omega 3, 6 & 9 (Plant-Based, Fish-Oil Free)",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "30 Ml",
        "price": 549,
        "mrp": 599,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Product Design",
        "content": "The dietary supplement comes in an amber-coloured bottle with a dropper-style cap for convenient handling."
      },
      {
        "title": "Quality Ingredients",
        "content": "The label identifies the product as a natural vegan Omega 3, 6 and 9 supplement."
      },
      {
        "title": "Taste & Experience",
        "content": "The liquid formula is presented in a compact bottle designed for easy dispensing."
      },
      {
        "title": "Dietary Suitability",
        "content": "The packaging prominently identifies the supplement as vegan and fish oil free."
      },
      {
        "title": "Versatile Occasion",
        "content": "The compact bottle is suitable for keeping in a personal wellness routine at home or while travelling."
      },
      {
        "title": "Daily Essential",
        "content": "The front label highlights the product for heart, brain and immunity wellness support."
      }
    ]
  },
  {
    "slug": "jains-prakrutik-gas-drops-pack-of-1",
    "name": "Jain's Prakrutik Gas Drops Pack Of 1",
    "category": "food-supplements",
    "price": 299,
    "mrp": 330,
    "size": "15 Ml",
    "images": [
      "/uploads/products/jains-prakrutik-gas-drops-pack-of-1/image-1.png",
      "/uploads/products/jains-prakrutik-gas-drops-pack-of-1/image-2.png",
      "/uploads/products/jains-prakrutik-gas-drops-pack-of-1/image-3.png"
    ],
    "description": "Product Design: The product is presented in a compact dark glass bottle with a blue Gujarati-language label. User Experience: The dropper-style closure supports controlled dispensing from the bottle. Packaging: The bottle features a metallic gold collar and a white rubber dropper top for a distinctive appearance. Compact Format: Its small bottle design makes it convenient to store and carry.",
    "highlights": [
      "Product Design: The product is presented in a compact dark glass bottle with a blue Gu",
      "User Experience: The dropper-style closure supports controlled dispensing from the bott",
      "Packaging: The bottle features a metallic gold collar and a white rubber dropper",
      "Compact Format: Its small bottle design makes it convenient to store and carry."
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": false,
    "newArrival": false,
    "idealFor": "Gas And Digestive Discomfort Relief",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Ayurvedic Herbal Blend (As Per Label)",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "15 Ml",
        "price": 299,
        "mrp": 330,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Product Design",
        "content": "The product is presented in a compact dark glass bottle with a blue Gujarati-language label."
      },
      {
        "title": "User Experience",
        "content": "The dropper-style closure supports controlled dispensing from the bottle."
      },
      {
        "title": "Packaging",
        "content": "The bottle features a metallic gold collar and a white rubber dropper top for a distinctive appearance."
      },
      {
        "title": "Compact Format",
        "content": "Its small bottle design makes it convenient to store and carry."
      }
    ]
  },
  {
    "slug": "jains-prakrutik-wheat-grass-tablets",
    "name": "Jain's Prakrutik Wheat Grass Tablets",
    "category": "food-supplements",
    "price": 450,
    "mrp": 500,
    "size": "100 Tablets",
    "images": [
      "/uploads/products/jains-prakrutik-wheat-grass-tablets/image-1.png",
      "/uploads/products/jains-prakrutik-wheat-grass-tablets/image-2.png",
      "/uploads/products/jains-prakrutik-wheat-grass-tablets/image-3.png",
      "/uploads/products/jains-prakrutik-wheat-grass-tablets/image-4.png"
    ],
    "description": "Premium Quality: The jar contains wheat grass tablets presented as a natural dietary supplement. Product Design: The product is packed in a compact transparent jar with a secure white screw-on lid. User Experience: The tablet format offers a convenient way to store and use the supplement. Versatile Occasion: The compact jar is suitable for keeping at home or carrying while travelling. Quality Assurance: The label prominently identifies the product as wheat grass tablets and displays a 100 percent natural claim. Variety And Options: The pack visibly contains 100 tablets and shows a 500 milligram marking on the label.",
    "highlights": [
      "Premium Quality: The jar contains wheat grass tablets presented as a natural dietary su",
      "Product Design: The product is packed in a compact transparent jar with a secure white",
      "User Experience: The tablet format offers a convenient way to store and use the supplem",
      "Versatile Occasion: The compact jar is suitable for keeping at home or carrying while trav"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": false,
    "newArrival": false,
    "idealFor": "Daily Wellness And Detox Support",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Wheatgrass (100% Natural)",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "100 Tablets",
        "price": 450,
        "mrp": 500,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Premium Quality",
        "content": "The jar contains wheat grass tablets presented as a natural dietary supplement."
      },
      {
        "title": "Product Design",
        "content": "The product is packed in a compact transparent jar with a secure white screw-on lid."
      },
      {
        "title": "User Experience",
        "content": "The tablet format offers a convenient way to store and use the supplement."
      },
      {
        "title": "Versatile Occasion",
        "content": "The compact jar is suitable for keeping at home or carrying while travelling."
      },
      {
        "title": "Quality Assurance",
        "content": "The label prominently identifies the product as wheat grass tablets and displays a 100 percent natural claim."
      },
      {
        "title": "Variety And Options",
        "content": "The pack visibly contains 100 tablets and shows a 500 milligram marking on the label."
      }
    ]
  },
  {
    "slug": "ambshatha-sharbat-powder-bhindi-pack-of-2",
    "name": "Ambshatha Sharbat Powder (Bhindi) Pack Of 2",
    "category": "food-supplements",
    "price": 350,
    "mrp": 400,
    "size": "200gm + 200gm",
    "images": [
      "/uploads/products/ambshatha-sharbat-powder-bhindi-pack-of-2/image-1.png",
      "/uploads/products/ambshatha-sharbat-powder-bhindi-pack-of-2/image-2.png"
    ],
    "description": "Refreshing Bhindi Sharbat Powder: A delicious and refreshing powder blend designed to prepare a flavorful sharbat at home. Pack of 2: Conveniently packed as a set of two bottles, making it suitable for regular use or sharing with family. Rich &amp; Flavorful: Offers a vibrant taste and appealing colour for a refreshing beverage. Easy to Prepare: Simply mix the required quantity of powder with water, stir well, and enjoy a refreshing drink. Versatile Beverage: Perfect for serving chilled during summer, family gatherings, parties, or everyday refreshment. Convenient Packaging: Packed in an easy-to-store bottle that helps keep the powder convenient for daily use. Appealing Colour: Creates a bright and attractive sharbat that looks inviting when served chilled. For Family Enjoyment: A convenient beverage option that can be prepared according to individual taste preferences. Great for Different Occasions: Suitable for enjoying at home, entertaining guests, or serving with meals. Value Pack: The pack of 2 provides a convenient quantity for continued use and everyday beverage preparation.",
    "highlights": [
      "Refreshing Bhindi Sharbat Powder: A delicious and refreshing powder blend designed to prepare a flavorfu",
      "Pack of 2: Conveniently packed as a set of two bottles, making it suitable for re",
      "Rich &amp; Flavorful: Offers a vibrant taste and appealing colour for a refreshing beverage.",
      "Easy to Prepare: Simply mix the required quantity of powder with water, stir well, and"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": true,
    "newArrival": false,
    "idealFor": "Boots Immunity",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Ambshatha Sharbat Powder (Bhindi) Pack Of 2",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "200gm + 200gm",
        "price": 350,
        "mrp": 400,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Refreshing Bhindi Sharbat Powder",
        "content": "A delicious and refreshing powder blend designed to prepare a flavorful sharbat at home."
      },
      {
        "title": "Pack of 2",
        "content": "Conveniently packed as a set of two bottles, making it suitable for regular use or sharing with family."
      },
      {
        "title": "Rich &amp; Flavorful",
        "content": "Offers a vibrant taste and appealing colour for a refreshing beverage."
      },
      {
        "title": "Easy to Prepare",
        "content": "Simply mix the required quantity of powder with water, stir well, and enjoy a refreshing drink."
      },
      {
        "title": "Versatile Beverage",
        "content": "Perfect for serving chilled during summer, family gatherings, parties, or everyday refreshment."
      },
      {
        "title": "Convenient Packaging",
        "content": "Packed in an easy-to-store bottle that helps keep the powder convenient for daily use."
      },
      {
        "title": "Appealing Colour",
        "content": "Creates a bright and attractive sharbat that looks inviting when served chilled."
      },
      {
        "title": "For Family Enjoyment",
        "content": "A convenient beverage option that can be prepared according to individual taste preferences."
      },
      {
        "title": "Great for Different Occasions",
        "content": "Suitable for enjoying at home, entertaining guests, or serving with meals."
      },
      {
        "title": "Value Pack",
        "content": "The pack of 2 provides a convenient quantity for continued use and everyday beverage preparation."
      }
    ]
  },
  {
    "slug": "jains-prakrutik-gir-gai-nabhya-belly-button-oil",
    "name": "Jain's Prakrutik Gir Gai Nabhya Belly Button Oil",
    "category": "gir-cow-products",
    "price": 430,
    "mrp": 599,
    "size": "15 ml",
    "images": [
      "/uploads/products/jains-prakrutik-gir-gai-nabhya-belly-button-oil/image-1.png",
      "/uploads/products/jains-prakrutik-gir-gai-nabhya-belly-button-oil/image-2.png",
      "/uploads/products/jains-prakrutik-gir-gai-nabhya-belly-button-oil/image-3.png"
    ],
    "description": "Product Design: This Belly Button Oil Comes In A Compact Amber Glass Bottle With A Gold-Toned Dropper Cap For Controlled Application. Product Details: The Bottle Contains 15 Ml Of Gir Gai Nabhya Oil As Displayed On The Label. Skin Feel & Application: The Dropper Format Supports Applying A Few Drops Directly To The Belly Button. Ease Of Use: The Illustrated Instructions Show Cleaning The Belly Button With Normal Warm Water Before Application. Versatile Occasion: The Product Is Designed For A Simple Personal Care Routine At Home. Beauty Essential: Its Compact Size Makes It Convenient To Keep As Part Of A Regular Self-Care Collection.",
    "highlights": [
      "Product Design: This Belly Button Oil Comes In A Compact Amber Glass Bottle With A Gol",
      "Product Details: The Bottle Contains 15 Ml Of Gir Gai Nabhya Oil As Displayed On The La",
      "Skin Feel & Application: The Dropper Format Supports Applying A Few Drops Directly To The Belly",
      "Ease Of Use: The Illustrated Instructions Show Cleaning The Belly Button With Norma"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": true,
    "newArrival": true,
    "idealFor": "Unisex",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Jain's Prakrutik Gir Gai Nabhya Belly Button Oil",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "15 ml",
        "price": 430,
        "mrp": 599,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Product Design",
        "content": "This Belly Button Oil Comes In A Compact Amber Glass Bottle With A Gold-Toned Dropper Cap For Controlled Application."
      },
      {
        "title": "Product Details",
        "content": "The Bottle Contains 15 Ml Of Gir Gai Nabhya Oil As Displayed On The Label."
      },
      {
        "title": "Skin Feel & Application",
        "content": "The Dropper Format Supports Applying A Few Drops Directly To The Belly Button."
      },
      {
        "title": "Ease Of Use",
        "content": "The Illustrated Instructions Show Cleaning The Belly Button With Normal Warm Water Before Application."
      },
      {
        "title": "Versatile Occasion",
        "content": "The Product Is Designed For A Simple Personal Care Routine At Home."
      },
      {
        "title": "Beauty Essential",
        "content": "Its Compact Size Makes It Convenient To Keep As Part Of A Regular Self-Care Collection."
      }
    ]
  },
  {
    "slug": "wood-pressed-safflower-oil",
    "name": "Wood Pressed Safflower Oil",
    "category": "wood-pressed-oil",
    "price": 620,
    "mrp": 690,
    "size": "1000 ML",
    "images": [
      "/uploads/products/wood-pressed-safflower-oil/image-1.png",
      "/uploads/products/wood-pressed-safflower-oil/image-2.png",
      "/uploads/products/wood-pressed-safflower-oil/image-3.jpeg",
      "/uploads/products/wood-pressed-safflower-oil/image-4.png"
    ],
    "description": "Wood Pressed Extraction: Made using the traditional wood pressing method to help retain the oil's natural taste, aroma, and nutritional qualities. Pure & Natural: Prepared from carefully selected safflower seeds without unnecessary additives or preservatives. Rich in Healthy Fats: Contains unsaturated fatty acids and can be a wholesome addition to a balanced diet. Natural Source of Vitamin E: Safflower oil naturally contains vitamin E, an antioxidant that supports overall wellness. Light & Pleasant Taste: Offers a mild flavour that blends easily with a variety of everyday dishes. Versatile Cooking Oil: Suitable for cooking, sautéing, salad dressings, and other everyday culinary preparations. Traditional Processing: Wood pressing is a traditional oil extraction technique designed to minimize excessive processing. Quality Safflower Seeds: Made from selected safflower seeds to deliver consistent quality and a naturally smooth oil. Everyday Wellness Choice: A convenient option for those looking to include naturally sourced oils in their regular lifestyle. Easy to Use: Ideal for home kitchens and suitable for a wide range of recipes, from everyday meals to light dressings.",
    "highlights": [
      "Wood Pressed Extraction: Made using the traditional wood pressing method to help retain the oil",
      "Pure & Natural: Prepared from carefully selected safflower seeds without unnecessary a",
      "Rich in Healthy Fats: Contains unsaturated fatty acids and can be a wholesome addition to a",
      "Natural Source of Vitamin E: Safflower oil naturally contains vitamin E, an antioxidant that suppor"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": false,
    "newArrival": false,
    "idealFor": "Cooking, Tadka, Rotis And Daily Nutrition",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "Wood Pressed Safflower Oil",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "1000 ML",
        "price": 620,
        "mrp": 690,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Wood Pressed Extraction",
        "content": "Made using the traditional wood pressing method to help retain the oil's natural taste, aroma, and nutritional qualities."
      },
      {
        "title": "Pure & Natural",
        "content": "Prepared from carefully selected safflower seeds without unnecessary additives or preservatives."
      },
      {
        "title": "Rich in Healthy Fats",
        "content": "Contains unsaturated fatty acids and can be a wholesome addition to a balanced diet."
      },
      {
        "title": "Natural Source of Vitamin E",
        "content": "Safflower oil naturally contains vitamin E, an antioxidant that supports overall wellness."
      },
      {
        "title": "Light & Pleasant Taste",
        "content": "Offers a mild flavour that blends easily with a variety of everyday dishes."
      },
      {
        "title": "Versatile Cooking Oil",
        "content": "Suitable for cooking, sautéing, salad dressings, and other everyday culinary preparations."
      },
      {
        "title": "Traditional Processing",
        "content": "Wood pressing is a traditional oil extraction technique designed to minimize excessive processing."
      },
      {
        "title": "Quality Safflower Seeds",
        "content": "Made from selected safflower seeds to deliver consistent quality and a naturally smooth oil."
      },
      {
        "title": "Everyday Wellness Choice",
        "content": "A convenient option for those looking to include naturally sourced oils in their regular lifestyle."
      },
      {
        "title": "Easy to Use",
        "content": "Ideal for home kitchens and suitable for a wide range of recipes, from everyday meals to light dressings."
      }
    ]
  },
  {
    "slug": "wood-pressed-groundnut-oil",
    "name": "Wood Pressed Groundnut Oil",
    "category": "wood-pressed-oil",
    "price": 2650,
    "mrp": 2700,
    "size": "5 Litre",
    "images": [
      "/uploads/products/wood-pressed-groundnut-oil/image-1.jpeg",
      "/uploads/products/wood-pressed-groundnut-oil/image-2.png"
    ],
    "description": "Traditional Wood Pressed: Extracted using the traditional wooden cold-press method to retain its natural goodness. 100% Pure Groundnut Oil: Made from carefully selected quality groundnuts without unnecessary additives. Rich Natural Aroma: Offers a natural nutty aroma and authentic groundnut flavour to enhance everyday cooking. Naturally Nutrient Rich: Contains healthy fats and vitamin E, making it a flavourful cooking oil choice. Minimal Processing: Extracted using a traditional process with minimal heat to preserve its natural characteristics. Versatile Cooking: Ideal for frying, sautéing, roasting and preparing a variety of Indian dishes. Authentic Taste: Enhances the flavour of curries, vegetables, snacks and traditional recipes. Everyday Cooking Essential: Suitable for regular household cooking and various culinary applications.",
    "highlights": [
      "Traditional Wood Pressed: Extracted using the traditional wooden cold-press method to retain its",
      "100% Pure Groundnut Oil: Made from carefully selected quality groundnuts without unnecessary ad",
      "Rich Natural Aroma: Offers a natural nutty aroma and authentic groundnut flavour to enhanc",
      "Naturally Nutrient Rich: Contains healthy fats and vitamin E, making it a flavourful cooking oi"
    ],
    "howToUse": "Use as recommended on the pack or consult an Ayurvedic physician.",
    "bestSeller": true,
    "newArrival": false,
    "idealFor": "All ages and wellness routines",
    "countryOfOrigin": "India",
    "brandName": "Jain's Prakrutik",
    "ingredients": "100% Wood-Pressed Groundnut Oil",
    "productType": "Natural Ayurvedic Product",
    "fssaiNo": "11521018000456",
    "packOf": 1,
    "deliveryDays": "Get it delivered in 3-6 days",
    "variants": [
      {
        "size": "5 Litre",
        "price": 2650,
        "mrp": 2700,
        "packOf": 1
      }
    ],
    "descriptionPoints": [
      {
        "title": "Traditional Wood Pressed",
        "content": "Extracted using the traditional wooden cold-press method to retain its natural goodness."
      },
      {
        "title": "100% Pure Groundnut Oil",
        "content": "Made from carefully selected quality groundnuts without unnecessary additives."
      },
      {
        "title": "Rich Natural Aroma",
        "content": "Offers a natural nutty aroma and authentic groundnut flavour to enhance everyday cooking."
      },
      {
        "title": "Naturally Nutrient Rich",
        "content": "Contains healthy fats and vitamin E, making it a flavourful cooking oil choice."
      },
      {
        "title": "Minimal Processing",
        "content": "Extracted using a traditional process with minimal heat to preserve its natural characteristics."
      },
      {
        "title": "Versatile Cooking",
        "content": "Ideal for frying, sautéing, roasting and preparing a variety of Indian dishes."
      },
      {
        "title": "Authentic Taste",
        "content": "Enhances the flavour of curries, vegetables, snacks and traditional recipes."
      },
      {
        "title": "Everyday Cooking Essential",
        "content": "Suitable for regular household cooking and various culinary applications."
      }
    ]
  }
];

export const reviews: Review[] = [];

export interface PolicySection {
  heading: string;
  content: string[];
  list?: string[];
}

export interface PolicyDocument {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  lastUpdated: string;
  badge?: string;
  intro: string;
  sections: PolicySection[];
  body: string[];
}

export const policies: Record<string, PolicyDocument> = {
  shipping: {
    slug: "shipping",
    title: "Shipping & Delivery Policy",
    subtitle: "Safe, temperature-conscious nationwide dispatch for our pure ghee, cold-pressed oils & wellness goods.",
    category: "Shipping & Delivery",
    lastUpdated: "November 2026",
    badge: "Free Express Delivery",
    intro: "At JAIN'S PRAKRUTIK, we take immense pride in ensuring that our traditionally crafted A2 Gir cow ghee, cold-pressed oils, wild sea buckthorn serums, and Jain kitchen delicacies reach your doorstep in their freshest, most pristine state. Every package is packed with protective, eco-conscious materials from our central fulfillment hub in Mumbai.",
    sections: [
      {
        heading: "1. Order Processing & Dispatch Timelines",
        content: [
          "All orders placed on our website are dispatched within 24 to 48 working hours from our Mumbai facility.",
          "Orders received on Sundays or national gazetted holidays are processed with priority on the immediate following business day.",
          "Our products—including glass-jar Bilona ghee and pure essential wellness oils—undergo a dual-stage quality seal inspection before leaving our dispatch counter."
        ],
        list: [
          "Mumbai & MMR Region: Dispatched same-day or within 24 hours.",
          "Rest of Maharashtra, Gujarat & Western India: 2 to 3 business days.",
          "Metro Cities (Delhi NCR, Bengaluru, Chennai, Hyderabad, Kolkata): 3 to 4 business days.",
          "Tier 2 & Tier 3 Cities / Interior Districts: 4 to 6 business days.",
          "Northeast, Jammu & Kashmir, and Special Remote Pincodes: 5 to 7 business days via India Post Speed Post."
        ]
      },
      {
        heading: "2. Zero Shipping Charges Nationwide",
        content: [
          "We offer 100% Free Shipping on all orders across India, irrespective of the order total or product weight. There are no hidden handling fees, fuel surcharges, or minimum cart thresholds."
        ]
      },
      {
        heading: "3. Trusted Courier Partners & Real-Time Tracking",
        content: [
          "We partner exclusively with top-tier logistics providers including Delhivery Express, BlueDart, DTDC, and India Post Speed Post.",
          "The moment your order leaves our facility, a live tracking Air Waybill (AWB) number and direct courier tracking link are automatically generated.",
          "You will receive an instant itemized invoice receipt and tracking link via your registered email address (dispatched through our secure Yahoo Mail gateway) as well as WhatsApp SMS notifications."
        ]
      },
      {
        heading: "4. Leak-Proof & Breakage-Free Packaging",
        content: [
          "Consumable oils and pure A2 cow ghee require special handling. We use heavy-gauge corrugated boxes, reinforced tamper-evident tapes, inner cushion moulds, and airtight induction seals to guarantee zero leakage during transit.",
          "Our cosmetic face serums and glass-dropper bottles are encased in thick shock-absorbent sleeves to prevent any transit breakage."
        ]
      },
      {
        heading: "5. Transit Damage Guarantee",
        content: [
          "In the extremely rare event that your package is received in a damaged, leaked, or broken condition, do not worry. JAIN'S PRAKRUTIK provides an unconditional Free Immediate Doorstep Replacement.",
          "Simply send us a quick photograph or video of the parcel on WhatsApp at +91 9322222251 or email brightsteelmumbai@yahoo.com within 5 days of delivery."
        ]
      }
    ],
    body: [
      "All orders placed on JAIN'S PRAKRUTIK are processed and dispatched within 24 to 48 working hours from our Mumbai hub.",
      "We provide 100% Free Shipping on every order across all 28 states and union territories of India, with zero minimum cart requirements.",
      "Typical transit delivery times range from 2 to 4 business days for metro locations and 3 to 6 business days for the rest of India.",
      "We partner with premier courier networks such as Delhivery, BlueDart, DTDC, and India Post, providing automated live SMS and Yahoo email tracking receipts.",
      "All fragile items, including glass jars of A2 Gir cow ghee and cold-pressed oils, are packaged in multi-layer shockproof materials with full transit breakage protection."
    ]
  },

  returns: {
    slug: "returns",
    title: "Return, Replacement & Refund Policy",
    subtitle: "5-Day Hassle-Free Return Guarantee for damaged, leaked, wrong, or defective wellness products.",
    category: "Returns & Refunds",
    lastUpdated: "November 2026",
    badge: "5 Days Return Guarantee",
    intro: "Your satisfaction and health are our highest priorities. Because our products consist of pure edible foods (A2 Bilona Ghee, Wood-Pressed Oils, Gravy Premixes) and Ayurvedic wellness formulations (Sea Buckthorn Serums, Nasya Drops), we maintain strict hygiene and FSSAI standards while ensuring customer protection for any genuine transit or quality concern.",
    sections: [
      {
        heading: "1. 5-Day Easy Return & Replacement Window",
        content: [
          "We offer a 5-day return and exchange window starting from the exact date of package delivery.",
          "If your package arrives in a damaged condition, contains a leaked container, has a broken seal, is past its shelf life, or contains an incorrect item, you are entitled to a 100% free doorstep replacement or a full refund."
        ]
      },
      {
        heading: "2. Hygiene & FSSAI Safety Guidelines",
        content: [
          "In accordance with Food Safety & Standards Authority of India (FSSAI) hygiene directives for consumable items:",
          "Edible oils, cow ghee, premix gravies, herbal capsules, and topical cosmetic serums cannot be accepted for return if the original outer seal has been broken, opened, or partially consumed, unless the product itself is spoiled or defective upon initial unboxing.",
          "All return requests must include the original product packaging, labels, and outer carton intact."
        ]
      },
      {
        heading: "3. Effortless 1-Step Return Initiation",
        content: [
          "No complicated paperwork or return forms required. To initiate a return or replacement:"
        ],
        list: [
          "WhatsApp us at +91 9322222251 or email brightsteelmumbai@yahoo.com.",
          "State your Order ID (e.g. JP-XXXXX) along with a brief photo or short unboxing video showing the damaged or leaked item.",
          "Our support team will verify your request within 2 to 4 working hours and immediately initiate a reverse pickup or courier a brand-new replacement parcel."
        ]
      },
      {
        heading: "4. Reverse Pickup & Shipping",
        content: [
          "We schedule a free reverse pickup from your doorstep via Delhivery or BlueDart.",
          "You do not have to bear any return shipping costs for valid damaged, defective, or incorrect items."
        ]
      },
      {
        heading: "5. Fast Refund Timelines & Settlement",
        content: [
          "Online Payments (Razorpay): Refunds are credited directly back to your original source account (UPI, Credit/Debit Card, NetBanking, or Wallet) within 5 to 7 business days from approval.",
          "Cash on Delivery (COD): For COD orders, our team will request your preferred UPI ID or Bank NEFT account details, and the refund will be credited within 24 to 48 hours of verification.",
          "Zero cancellation or restocking deductions are applied."
        ]
      }
    ],
    body: [
      "JAIN'S PRAKRUTIK provides an easy 5-day return and replacement window for any product that arrives damaged, leaked, defective, or incorrect.",
      "Due to FSSAI food hygiene regulations, consumable food items (A2 Ghee, Pressed Oils, Gravy Premixes) and personal care serums must remain unopened with intact seals for non-defective returns.",
      "To initiate a return, simply contact us via WhatsApp at +91 9322222251 or email brightsteelmumbai@yahoo.com with your Order ID and photo/video proof.",
      "We arrange free reverse doorstep pickups through our courier partners with zero shipping charges to the customer.",
      "Refunds for online orders are processed via Razorpay within 5–7 working days; COD refunds are transferred directly via UPI or NEFT within 24–48 hours."
    ]
  },

  privacy: {
    slug: "privacy",
    title: "Privacy & Data Protection Policy",
    subtitle: "Compliant with the Digital Personal Data Protection Act (DPDP Act, 2023) and IT Act, 2000.",
    category: "Legal & Privacy",
    lastUpdated: "November 2026",
    badge: "256-Bit SSL Encrypted",
    intro: "JAIN'S PRAKRUTIK respects your privacy and is deeply committed to safeguarding your personal information. This Privacy Policy details how we collect, store, handle, and protect your information when you browse our website, purchase our natural health products, and interact with our customer services.",
    sections: [
      {
        heading: "1. Information We Collect",
        content: [
          "We collect only the essential personal details required to accurately fulfill your orders, provide delivery updates, and issue tax invoice receipts:"
        ],
        list: [
          "Contact details: Full Name, 10-digit mobile phone number, and email address.",
          "Delivery details: Complete shipping address, landmark, city, state, and 6-digit postal PIN code.",
          "Order history: Purchased item titles, quantities, sizes, billing amount, and courier tracking numbers.",
          "Technical logs: IP address, device browser type, and anonymous session identifiers used for fraud prevention."
        ]
      },
      {
        heading: "2. Zero Third-Party Data Selling",
        content: [
          "We hold a strict ethical standard: We DO NOT sell, rent, lease, trade, or disclose your personal information or contact details to third-party telemarketers, data brokers, or advertising networks under any circumstances.",
          "Your information is accessible only to authorized fulfillment staff, our automated Yahoo Mail transactional receipt engine, and our contracted logistics partners (Delhivery, BlueDart) strictly for delivering your parcels."
        ]
      },
      {
        heading: "3. Payment Security & Encryption Standards",
        content: [
          "All online financial transactions are processed securely through Razorpay, India's leading payment gateway certified under PCI-DSS Level 1 compliance.",
          "Our entire website is encrypted with 256-bit Secure Sockets Layer (SSL) certificates.",
          "JAIN'S PRAKRUTIK NEVER stores, handles, or accesses your sensitive payment credentials, such as Card CVV, ATM PIN, UPI MPIN, or NetBanking passwords."
        ]
      },
      {
        heading: "4. Transactional Communications",
        content: [
          "When you place an order, we send itemized tax invoice receipts and delivery tracking updates directly to your provided email address via our Yahoo Mail SMTP relay and WhatsApp notifications.",
          "We do not spam you with unsolicited promotional calls. You may opt out of non-essential marketing emails at any time by clicking the unsubscribe link."
        ]
      },
      {
        heading: "5. Your Rights Under DPDP Act 2023",
        content: [
          "You possess the right to review, update, correct, or request the deletion of your personal account data stored in our records.",
          "To request a copy of your stored records or request complete deletion of your customer profile, email our Privacy Officer at brightsteelmumbai@yahoo.com."
        ]
      }
    ],
    body: [
      "We collect customer shipping addresses, phone numbers, and email addresses exclusively to fulfill orders and provide live tracking.",
      "We strictly do not sell, rent, or trade your personal data to third-party advertising companies or marketing agencies.",
      "Online payments are processed securely through Razorpay's PCI-DSS compliant, 256-bit SSL encrypted infrastructure.",
      "We never store sensitive financial data such as credit card CVVs, net banking credentials, or UPI PINs.",
      "You have full rights to request access, correction, or deletion of your customer data in accordance with the Digital Personal Data Protection Act (DPDP Act, 2023)."
    ]
  },

  terms: {
    slug: "terms",
    title: "Terms & Conditions of Service",
    subtitle: "Governing terms for purchasing natural products, bilona ghee, oils, and ayurvedic formulations.",
    category: "Legal & Privacy",
    lastUpdated: "November 2026",
    badge: "FSSAI Lic. 21520043000048",
    intro: "Welcome to JAIN'S PRAKRUTIK. By browsing this website, accessing our digital catalog, or placing an order for our natural products, you agree to comply with and be bound by the following terms, conditions, and disclaimers. Please review them carefully prior to purchasing.",
    sections: [
      {
        heading: "1. Brand Identity & Operating Entity",
        content: [
          "This website is owned and operated by JAIN'S PRAKRUTIK, located at Shop No. 4, Ground Floor, Near Jain Temple, Mumbai, Maharashtra 400002, India.",
          "We manufacture, package, and distribute pure food products, cold-pressed oils, and herbal wellness supplements under strict adherence to Food Safety and Standards Authority of India (FSSAI License No: 21520043000048)."
        ]
      },
      {
        heading: "2. Authenticity & Natural Variation Disclaimer",
        content: [
          "Our products are made using authentic, traditional, small-batch methods without artificial stabilizers, chemical bleaching, synthetic dyes, or preservatives.",
          "Because our A2 Gir Cow Ghee is curd-cultured and churned via the Vedic Bilona method, natural seasonal variations in color, aroma, and grain texture (danedaar consistency) may occur depending on the cows' seasonal fodder.",
          "Similarly, our wood-pressed oils are unrefined and unbleached; minor natural sedimentation at the bottom of the bottle is normal and confirms the purity of unadulterated cold-pressed extraction."
        ]
      },
      {
        heading: "3. Health & Wellness Information Disclaimer",
        content: [
          "All descriptions, benefits, and traditional folklore regarding Sea Buckthorn, Moringa, Nasya herbal drops, or Wood-Pressed Oils provided on this website are for educational and informational purposes only.",
          "Our dietary supplements and herbal wellness oils are not intended to substitute professional medical advice, diagnosis, or clinical treatment. Pregnant or nursing mothers and individuals with known medical conditions should consult a certified physician before starting any new herbal routine."
        ]
      },
      {
        heading: "4. Pricing, Accuracy & Order Acceptance",
        content: [
          "All prices listed on our portal are in Indian Rupees (INR) and are inclusive of all applicable Goods & Services Tax (GST).",
          "While we strive for absolute accuracy, in the event of an inadvertent typographical error or system pricing anomaly, JAIN'S PRAKRUTIK reserves the right to cancel or rectify orders placed under the incorrect rate, with immediate 100% refund of any amount charged."
        ]
      },
      {
        heading: "5. Intellectual Property & Governing Law",
        content: [
          "All trademarks, logos, photography, typography, text, and catalog descriptions featured on this website are the proprietary intellectual property of JAIN'S PRAKRUTIK.",
          "Any dispute, claim, or controversy arising out of or relating to your use of this service shall be governed by the laws of India and subject to the exclusive jurisdiction of the competent courts of Mumbai, Maharashtra."
        ]
      }
    ],
    body: [
      "JAIN'S PRAKRUTIK operates this online portal for direct-to-consumer natural foods, pure cow ghee, and wellness products under FSSAI License No: 21520043000048.",
      "Due to the authentic, traditional cold-pressed and bilona churning methods without artificial additives, natural seasonal variations in color, aroma, and grain texture may occur.",
      "All health and herbal descriptions are for informational wellness purposes only and do not constitute clinical medical advice.",
      "All product prices are quoted in Indian Rupees (INR) inclusive of GST, with transparent checkout totals.",
      "Transactions and use of this website are governed by the laws of India, under the exclusive jurisdiction of Mumbai courts."
    ]
  },

  payment: {
    slug: "payment",
    title: "Payment & Billing Policy",
    subtitle: "Transparent pricing, zero hidden fees, and bank-grade SSL encrypted checkout options.",
    category: "Legal & Privacy",
    lastUpdated: "November 2026",
    badge: "PCI-DSS Level 1 Secure",
    intro: "We offer seamless, secure, and diverse payment options to ensure a smooth shopping experience for every customer. Whether you prefer digital UPI payments or Cash on Delivery, all transactions are protected by industry-standard security protocols.",
    sections: [
      {
        heading: "1. Accepted Payment Methods",
        content: [
          "We accept a wide array of digital and cash payment options across India:"
        ],
        list: [
          "UPI (Unified Payments Interface): Google Pay, PhonePe, Paytm, BHIM, CRED, Amazon Pay, and all BHIM UPI apps.",
          "Credit & Debit Cards: Visa, MasterCard, RuPay, Maestro, and American Express issued by all major domestic and international banks.",
          "Net Banking: Direct digital account transfers supported across 50+ leading Indian banks.",
          "Mobile & Digital Wallets: Paytm Wallet, PhonePe Wallet, MobiKwik, and Freecharge.",
          "Cash on Delivery (COD): Pay in cash at your doorstep when your express parcel arrives."
        ]
      },
      {
        heading: "2. Zero Surcharges & Inclusive Tax Pricing",
        content: [
          "Every product price shown on JAIN'S PRAKRUTIK is 100% all-inclusive.",
          "We do not charge any additional convenience fees, payment gateway handling charges, or packaging surcharges at checkout."
        ]
      },
      {
        heading: "3. Automated Email Invoice Receipts",
        content: [
          "As soon as your online payment or COD order is confirmed, our automated billing engine dispatches an itemized tax invoice receipt to your email address from our official Yahoo Mail account (brightsteelmumbai@yahoo.com).",
          "You can also print an official tax invoice receipt anytime directly from your order confirmation screen or via the Track Order portal."
        ]
      },
      {
        heading: "4. Failed Transactions & Auto-Reversals",
        content: [
          "If money is debited from your bank account or UPI handle during a temporary network interruption but your order is not generated, do not worry.",
          "Our payment partner Razorpay initiates an automated reconciliation. The full amount is automatically credited back to your original bank account within 24 to 48 banking hours without requiring manual intervention."
        ]
      }
    ],
    body: [
      "We support all major payment modes including UPI (GPay, PhonePe, Paytm), Credit & Debit cards, NetBanking, digital wallets, and Cash on Delivery (COD).",
      "All product prices are inclusive of GST taxes with zero hidden processing charges or checkout surcharges.",
      "An official itemized invoice receipt is automatically sent to your provided email address via our Yahoo Mail gateway immediately after order placement.",
      "In the event of a dropped payment transaction, Razorpay's auto-reversal guarantees funds are returned to your source account within 24–48 banking hours."
    ]
  },

  quality: {
    slug: "quality",
    title: "Quality, Purity & Jain Compliance Guarantee",
    subtitle: "Vedic Bilona Churning, Wooden Ghani Extraction, FSSAI Standards & 100% No Onion, No Garlic.",
    category: "Quality & Compliance",
    lastUpdated: "November 2026",
    badge: "100% Pure & Jain Compliant",
    intro: "The name 'PRAKRUTIK' translates to that which is natural, unadulterated, and true to the Earth. JAIN'S PRAKRUTIK was founded on the uncompromising principle that daily food and self-care essentials must nourish your body without chemicals, preservatives, synthetic additives, or violence.",
    sections: [
      {
        heading: "1. Authentic Vedic A2 Gir Cow Bilona Ghee",
        content: [
          "Our Gir Cow Ghee is prepared strictly following the ancient 5-step Vedic Bilona method:",
          "Pure A2 milk is boiled slowly, cultured into whole curd in clay pots, churned with two-way wooden bilona churners to yield pure makkhan (butter), and gently melted on low flame to produce aromatic, golden, danedaar ghee.",
          "Free from artificial essences, colors, animal rennet, palm oil, or adulterants."
        ]
      },
      {
        heading: "2. Real Wooden Ghani (Kachi Ghani) Pressed Oils",
        content: [
          "Unlike commercial refined oils that undergo high-heat refining (above 200°C) with chemical hexane solvents and caustic soda, our oils are extracted in traditional wooden churners (Marachekku / Lakdi Ghani) at ambient room temperature (<45°C).",
          "This gentle, slow cold-pressing preserves all naturally occurring Vitamin E, Omega fatty acids, antioxidants, and original nutty flavours."
        ]
      },
      {
        heading: "3. 100% Strictly Jain-Compliant Food Preparation",
        content: [
          "We cater lovingly to Jain and satvik households:",
          "All our ready-to-cook premixes, gravies, chutneys, and snacks are prepared strictly without onion, without garlic, and without any root vegetable adulteration.",
          "Our production kitchens are 100% pure vegetarian, sanitized, and dedicated solely to satvik, ahimsa-compliant food crafting."
        ]
      },
      {
        heading: "4. Himalayan Wild Sea Buckthorn Formulations",
        content: [
          "Our wild sea buckthorn berries are hand-harvested from high-altitude valleys in the pristine Himalayas (Ladakh and Spiti).",
          "Rich in rare Omega 7, Vitamin C, and over 190 bioactive nutrients, our cold-processed juices and face serums are free from synthetic parabens, sulfates, and mineral oils."
        ]
      },
      {
        heading: "5. FSSAI Certified Operations",
        content: [
          "Every batch of our product is produced, packaged, and labeled under stringent food safety protocols under Central/State FSSAI License No: 21520043000048."
        ]
      }
    ],
    body: [
      "JAIN'S PRAKRUTIK guarantees 100% natural, unadulterated, and preservative-free products across our catalog.",
      "Our A2 Gir Cow Ghee is made the Vedic Bilona way from curd-cultured A2 milk, slow-cooked in traditional vessels.",
      "Our cooking oils are extracted in wooden churners (Kachi Ghani) at low temperatures to preserve vital nutrients without chemical solvents.",
      "All kitchen premixes, gravies, and snacks strictly skip onion and garlic, adhering 100% to Jain satvik dietary principles.",
      "Our facility and products operate under full FSSAI certification (License No: 21520043000048)."
    ]
  },

  cancellation: {
    slug: "cancellation",
    title: "Order Cancellation Policy",
    subtitle: "Simple, flexible cancellation terms before dispatch with 100% immediate refunds.",
    category: "Returns & Refunds",
    lastUpdated: "November 2026",
    badge: "1-Click Cancellation",
    intro: "We understand that plans can change or an accidental order might be placed. JAIN'S PRAKRUTIK provides a transparent, zero-penalty cancellation policy designed for your convenience.",
    sections: [
      {
        heading: "1. Cancellation Prior to Shipment Dispatch",
        content: [
          "You can cancel your order anytime before it has been dispatched from our Mumbai facility (typically within 12 to 24 hours of placement).",
          "You can cancel directly by clicking 'Cancel Order' on the Track Order page (/orders) using your Order ID, or by sending a quick WhatsApp message to +91 9322222251.",
          "Upon cancellation, 100% of your paid amount will be immediately refunded to your original payment method with zero cancellation fees."
        ]
      },
      {
        heading: "2. Cancellation After Dispatch",
        content: [
          "If your package has already been handed over to the courier partner (Delhivery/BlueDart) and is in transit, the shipment cannot be intercepted mid-route.",
          "However, you can simply decline/refuse delivery when the courier delivery executive arrives at your doorstep.",
          "Once the courier marks the parcel as 'Return to Origin (RTO)', your full refund will be processed promptly."
        ]
      },
      {
        heading: "3. Cancellation of Cash on Delivery (COD) Orders",
        content: [
          "You may cancel any COD order before dispatch via WhatsApp, SMS, or the online order portal without any cancellation penalty."
        ]
      }
    ],
    body: [
      "Orders can be cancelled free of cost anytime before they are dispatched from our Mumbai fulfillment center.",
      "Cancellations can be made directly on the Track Order page (/orders) or via WhatsApp at +91 9322222251.",
      "For orders cancelled before shipment, a 100% refund is initiated immediately with zero cancellation fees.",
      "If the order is already in transit, simply refuse delivery when the courier arrives, and full refund will be credited upon transit return."
    ]
  },

  grievance: {
    slug: "grievance",
    title: "Grievance Redressal & Customer Protection",
    subtitle: "In accordance with the Consumer Protection (E-Commerce) Rules, 2020.",
    category: "Customer Support",
    lastUpdated: "November 2026",
    badge: "Consumer Protection Compliant",
    intro: "In compliance with the Information Technology Act, 2000 and the Consumer Protection (E-Commerce) Rules, 2020, JAIN'S PRAKRUTIK has instituted a dedicated Grievance Redressal mechanism to resolve any consumer query, dissatisfaction, or service issue in a fair, transparent, and timely manner.",
    sections: [
      {
        heading: "1. Designated Grievance Officer",
        content: [
          "If you have an unresolved issue regarding an order, payment, product quality, or delivery delay, you may directly contact our designated Grievance Officer:"
        ],
        list: [
          "Designation: Nodal & Grievance Redressal Officer",
          "Entity: JAIN'S PRAKRUTIK (Bright Steel & Agro Products)",
          "Physical Office Address: Shop No. 4, Ground Floor, Near Jain Temple, Mumbai, Maharashtra 400002, India",
          "Dedicated Email: brightsteelmumbai@yahoo.com (Subject: Attention: Grievance Officer - Order ID)",
          "Direct Helpline: +91 9322222251",
          "Working Hours: Monday to Saturday, 9:30 AM to 6:30 PM IST (excluding national holidays)"
        ]
      },
      {
        heading: "2. Resolution Timeframe & Escalation",
        content: [
          "Acknowledgement: Every formal grievance submitted will be acknowledged with a unique ticket reference number within 48 business hours.",
          "Investigation & Resolution: The Grievance Officer will investigate your concern with the respective fulfillment, quality, or logistics department and provide a complete resolution within 30 days from the date of receipt.",
          "Our customer support team is also available 24/7 via WhatsApp at +91 9322222251 for instant real-time assistance."
        ]
      }
    ],
    body: [
      "In compliance with the Consumer Protection (E-Commerce) Rules, 2020, JAIN'S PRAKRUTIK maintains a dedicated Grievance Redressal Officer.",
      "Customers can address complaints directly to our Grievance Officer via email at brightsteelmumbai@yahoo.com or by phone at +91 9322222251.",
      "Office Address: Shop No. 4, Ground Floor, Near Jain Temple, Mumbai, Maharashtra 400002, India.",
      "All formal grievances are acknowledged within 48 business hours and resolved within 30 days."
    ]
  }
};

// Aliases for seamless URL compatibility
policies["refund"] = policies["returns"];
policies["payments"] = policies["payment"];
policies["authenticity"] = policies["quality"];
policies["grievance-redressal"] = policies["grievance"];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug || (slug === "wood-pressed-oils" && c.slug === "wood-pressed-oil"));
}
export function getProduct(slug: string) {
  if (!slug) return undefined;
  const s = slug.toLowerCase();
  return products.find((p) => p.slug === s) || 
         products.find((p) => p.slug.replace(/^jains-prakrutik-/, '') === s.replace(/^jains-prakrutik-/, '')) ||
         products.find((p) => p.slug.includes(s) || s.includes(p.slug));
}

export const collections: Record<string, { title: string; filter: (p: Product) => boolean }> = {
  "all-products": { title: "All Products", filter: () => true },
  "best-sellers": { title: "Fan Favorites", filter: (p) => !!p.bestSeller },
  "new-arrivals": { title: "Fresh Finds", filter: (p) => !!p.newArrival },
};

export function getCollection(slug: string): { title: string; blurb?: string; items: Product[] } | undefined {
  const c = collections[slug];
  if (c) return { title: c.title, items: products.filter(c.filter) };
  const cat = getCategory(slug);
  if (cat) return { title: cat.name, blurb: cat.blurb, items: products.filter((p) => p.category === cat.slug) };
  return undefined;
}
