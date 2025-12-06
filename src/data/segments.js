// src/data/segments.js

// Brand logo URLs and data
const brandLogos = {
  // Clothing brands
  "Outfitters": "https://vectorseek.com/wp-content/uploads/2023/04/Outfitters-Logo-Vector.jpg",
  "Breakout": "data:image/png;base64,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",
  "Levi's": "https://logos-world.net/wp-content/uploads/2020/04/Levis-Logo.png",
  "Khaadi": "https://upload.wikimedia.org/wikipedia/commons/4/41/Khaadi_logo_%282022%29.png",
  "J.": "https://www.pakpedia.pk/files/Image/J.-Junaid-Jamshed.png",
  "Nike": "https://logos-world.net/wp-content/uploads/2020/04/Nike-Logo.png",
  "Adidas": "https://logos-world.net/wp-content/uploads/2020/04/Adidas-Logo.png",
  
  // Restaurant brands
  "KFC": "https://upload.wikimedia.org/wikipedia/sco/thumb/b/bf/KFC_logo.svg/1200px-KFC_logo.svg.png",
  "McDonald's": "https://logos-world.net/wp-content/uploads/2020/04/McDonalds-Logo.png",
  "Pizza Hut": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Pizza_Hut_international_logo_2014.svg/2175px-Pizza_Hut_international_logo_2014.svg.png",
  "Domino's": "https://www.shutterstock.com/image-vector/dominos-pizza-logo-design-slice-600nw-2407345177.jpg",
  "Gloria Jeans": "https://images.seeklogo.com/logo-png/50/1/gloria-jeans-coffees-logo-png_seeklogo-502947.png",
  "OPT Pizzeria": "https://img.freepik.com/premium-vector/logo-italian-pizzeria-modern-style-bright-minimalistic-pizza-restaurant-vector-symbol_605910-1587.jpg?semt=ais_se_enriched&w=740&q=80",
  "Hardee's": "https://images.seeklogo.com/logo-png/48/1/hardees-logo-png_seeklogo-489703.png",
  
  // Pharmacy brands
  "D-Watson": "https://www.dwatson.com.pk/images/logo.png",
  "Servaid": "https://www.franchisepk.com/public/user_img/WhatsApp_Image_2022-06-16_at_5_01_18_PM.jpeg",
  "EBCO": "https://technicaltradelinks.com/wp-content/uploads/2022/12/unnamed.png",
  "Imtiaz Pharmacy": "https://mir-s3-cdn-cf.behance.net/project_modules/max_632_webp/49af42103823967.5f55ea2106caa.jpg",
  "Clinix": "https://media.licdn.com/dms/image/v2/C560BAQHp0EsAQI16qA/company-logo_200_200/company-logo_200_200/0/1630668448478/clinix_private_limited_logo?e=2147483647&v=beta&t=Hz25A3zazjKiG8a3KDahr_DZjxTSMc_quJDqC3arHU4",
  "Sehat": "https://www.shutterstock.com/shutterstock/photos/2214305161/display_1500/stock-vector-sehat-plus-logo-design-urdu-type-logo-health-logo-plus-logo-2214305161.jpg",
  "DVAGO": "https://play-lh.googleusercontent.com/tM_BSl14W0JOJoxJ_P3jrc-DnYSeDfw9j2MnqDPAekL8cDN_6JIYS-GLnBb6z3MC_hY",
  
  // Supermarket brands
  "Imtiaz": "https://mir-s3-cdn-cf.behance.net/project_modules/max_632_webp/49af42103823967.5f55ea2106caa.jpg",
  "Carrefour": "https://cdn.freebiesupply.com/logos/large/2x/carrefour-2-logo-png-transparent.png",
  "Al-Fatah": "https://pbs.twimg.com/profile_images/1397452379784683526/UL_Vb9xz_400x400.jpg",
  "Metro": "https://e7.pngegg.com/pngimages/117/284/png-clipart-metro-cash-carry-retail-cash-and-carry-supermarket-metro-miscellaneous-company-thumbnail.png",
  "Chase Up": "https://media.licdn.com/dms/image/v2/D4E0BAQGgh5EcdKn9GA/company-logo_400_400/company-logo_400_400/0/1694934475556?e=2147483647&v=beta&t=aYY_EO_ce-cNi-uOLFHZ1xAJDoFWLLq0Ep0qG6xFaNE",
  "Naheed": "https://yt3.googleusercontent.com/yKiyiPFdIdrS4iD7MjR4CUHymbRBeruBGupEpgi0yv28BIELvmyhYe-4Ki-OYZ1aKIMMui-hCg=s900-c-k-c0x00ffffff-no-rj",
  "Hyperstar": "https://mir-s3-cdn-cf.behance.net/projects/404/ee885734255909.Y3JvcCw2NzAsNTIzLDAsNzM.jpg",
};

// Brand descriptions
const brandDescriptions = {
  // Clothing
  "Outfitters": "Leading fashion brand offering trendy clothing and accessories for men and women.",
  "Breakout": "Contemporary fashion brand with stylish designs for the modern generation.",
  "Levi's": "Iconic denim brand known for quality jeans and casual wear worldwide.",
  "Khaadi": "Traditional and modern fusion wear with beautiful prints and designs.",
  "J.": "Premium fashion brand offering sophisticated and elegant clothing collections.",
  "Nike": "World's leading athletic brand for sports apparel, shoes, and accessories.",
  "Adidas": "Global sportswear brand known for innovative athletic gear and lifestyle products.",
  
  // Restaurants
  "KFC": "Finger-licking good fried chicken and delicious fast food favorites.",
  "McDonald's": "World's favorite fast food chain serving burgers, fries, and more.",
  "Pizza Hut": "Authentic Italian-style pizzas with fresh ingredients and great taste.",
  "Domino's": "Fast pizza delivery with a wide variety of delicious pizza options.",
  "Gloria Jeans": "Premium coffee and beverages with a cozy café atmosphere.",
  "OPT Pizzeria": "Artisanal pizzas with unique flavors and premium ingredients.",
  "Hardee's": "Juicy burgers, crispy fries, and hearty meals for the whole family.",
  
  // Pharmacies
  "D-Watson": "Trusted pharmacy chain providing quality medicines and health products.",
  "Servaid": "Reliable pharmacy with certified medicines and professional healthcare services.",
  "EBCO": "Comprehensive pharmacy services with genuine medicines and wellness products.",
  "Imtiaz Pharmacy": "Leading pharmacy chain offering medicines, health products, and consultations.",
  "Clinix": "Modern pharmacy with certified pharmacists and quality healthcare solutions.",
  "Sehat": "Your health partner providing authentic medicines and medical supplies.",
  "DVAGO": "Professional pharmacy services with genuine products and expert advice.",
  
  // Supermarkets
  "Imtiaz": "One-stop shop for all your grocery needs with fresh produce and daily essentials.",
  "Carrefour": "International supermarket chain offering quality products at great prices.",
  "Al-Fatah": "Premium supermarket with a wide range of local and imported products.",
  "Metro": "Wholesale and retail supermarket with bulk buying options and great deals.",
  "Chase Up": "Modern supermarket chain with fresh groceries and household items.",
  "Naheed": "Convenient supermarket offering quality products and excellent customer service.",
  "Hyperstar": "Large format store with extensive product range and competitive prices.",
};

// Discount offers for each brand
const brandOffers = {
  "Outfitters": [
    { id: 1, title: "Buy 1 Get 1 Free", description: "On selected t-shirts and casual wear", code: "OUTFITTERS-B1G1" },
    { id: 2, title: "40% OFF", description: "On all winter collection items", code: "OUTFITTERS-WINTER40" },
    { id: 3, title: "Free Shipping", description: "On orders above Rs. 5000", code: "OUTFITTERS-FREE5000" },
  ],
  "Breakout": [
    { id: 1, title: "30% OFF", description: "On all new arrivals", code: "BREAKOUT-NEW30" },
    { id: 2, title: "Buy 2 Get 1 Free", description: "On selected jeans and pants", code: "BREAKOUT-B2G1" },
  ],
  "Levi's": [
    { id: 1, title: "25% OFF", description: "On all denim products", code: "LEVIS-DENIM25" },
    { id: 2, title: "Free Accessories", description: "With purchase of jeans above Rs. 8000", code: "LEVIS-FREE8000" },
  ],
  "Khaadi": [
    { id: 1, title: "35% OFF", description: "On all unstitched fabric", code: "KHAADI-FABRIC35" },
    { id: 2, title: "Buy 1 Get 1 Free", description: "On selected ready-to-wear items", code: "KHAADI-B1G1" },
  ],
  "J.": [
    { id: 1, title: "20% OFF", description: "On all premium collections", code: "J-PREMIUM20" },
  ],
  "Nike": [
    { id: 1, title: "30% OFF", description: "On all sports shoes", code: "NIKE-SHOES30" },
    { id: 2, title: "Buy 2 Get 1 Free", description: "On selected apparel", code: "NIKE-B2G1" },
  ],
  "Adidas": [
    { id: 1, title: "25% OFF", description: "On all athletic wear", code: "ADIDAS-ATHLETIC25" },
    { id: 2, title: "Free Bag", description: "With purchase above Rs. 10000", code: "ADIDAS-BAG10000" },
  ],
  "KFC": [
    { id: 1, title: "Buy 1 Get 1 Free", description: "On any burger combo", code: "KFC-BURGER-B1G1" },
    { id: 2, title: "20% OFF", description: "On family bucket meals", code: "KFC-FAMILY20" },
  ],
  "McDonald's": [
    { id: 1, title: "Free Fries", description: "With any meal purchase", code: "MCD-FRIES-FREE" },
    { id: 2, title: "15% OFF", description: "On breakfast menu", code: "MCD-BREAKFAST15" },
  ],
  "Pizza Hut": [
    { id: 1, title: "30% OFF", description: "On all large pizzas", code: "PIZZAHUT-LARGE30" },
    { id: 2, title: "Buy 1 Get 1 Free", description: "On medium pizzas", code: "PIZZAHUT-MEDIUM-B1G1" },
  ],
  "Domino's": [
    { id: 1, title: "25% OFF", description: "On orders above Rs. 2000", code: "DOMINOS-2000-25" },
    { id: 2, title: "Free Garlic Bread", description: "With any pizza order", code: "DOMINOS-GARLIC-FREE" },
  ],
  "Gloria Jeans": [
    { id: 1, title: "Buy 1 Get 1 Free", description: "On all coffee beverages", code: "GJ-COFFEE-B1G1" },
    { id: 2, title: "20% OFF", description: "On all desserts", code: "GJ-DESSERTS20" },
  ],
  "OPT Pizzeria": [
    { id: 1, title: "35% OFF", description: "On all artisanal pizzas", code: "OPT-PIZZA35" },
  ],
  "Hardee's": [
    { id: 1, title: "Buy 1 Get 1 Free", description: "On any burger", code: "HARDEES-BURGER-B1G1" },
    { id: 2, title: "Free Drink", description: "With any combo meal", code: "HARDEES-COMBO-DRINK" },
  ],
  "D-Watson": [
    { id: 1, title: "15% OFF", description: "On all medicines and health products", code: "DWATSON-HEALTH15" },
    { id: 2, title: "Buy 2 Get 1 Free", description: "On selected vitamins", code: "DWATSON-VITAMINS-B2G1" },
  ],
  "Servaid": [
    { id: 1, title: "20% OFF", description: "On all prescription medicines", code: "SERVAID-PRESC20" },
  ],
  "EBCO": [
    { id: 1, title: "25% OFF", description: "On all wellness products", code: "EBCO-WELLNESS25" },
  ],
  "Imtiaz Pharmacy": [
    { id: 1, title: "Buy 1 Get 1 Free", description: "On selected health supplements", code: "IMTIAZPHARMA-B1G1" },
  ],
  "Clinix": [
    { id: 1, title: "30% OFF", description: "On all baby care products", code: "CLINIX-BABY30" },
  ],
  "Sehat": [
    { id: 1, title: "20% OFF", description: "On all first aid products", code: "SEHAT-FIRSTAID20" },
  ],
  "DVAGO": [
    { id: 1, title: "15% OFF", description: "On all skincare products", code: "DVAGO-SKINCARE15" },
  ],
  "Imtiaz": [
    { id: 1, title: "Buy 1 Get 1 Free", description: "On selected grocery items", code: "IMTIAZ-GROCERY-B1G1" },
    { id: 2, title: "10% OFF", description: "On all fresh produce", code: "IMTIAZ-PRODUCE10" },
  ],
  "Carrefour": [
    { id: 1, title: "25% OFF", description: "On all household items", code: "CARREFOUR-HOUSE25" },
    { id: 2, title: "Free Delivery", description: "On orders above Rs. 5000", code: "CARREFOUR-DELIVERY5000" },
  ],
  "Al-Fatah": [
    { id: 1, title: "20% OFF", description: "On all imported products", code: "ALFATAH-IMPORT20" },
  ],
  "Metro": [
    { id: 1, title: "Buy 2 Get 1 Free", description: "On selected bulk items", code: "METRO-BULK-B2G1" },
    { id: 2, title: "15% OFF", description: "On all frozen foods", code: "METRO-FROZEN15" },
  ],
  "Chase Up": [
    { id: 1, title: "30% OFF", description: "On all dairy products", code: "CHASEUP-DAIRY30" },
  ],
  "Naheed": [
    { id: 1, title: "Buy 1 Get 1 Free", description: "On selected snacks and beverages", code: "NAHEED-SNACKS-B1G1" },
  ],
  "Hyperstar": [
    { id: 1, title: "25% OFF", description: "On all electronics and appliances", code: "HYPERSTAR-ELECTRONICS25" },
    { id: 2, title: "Free Gift", description: "With purchase above Rs. 10000", code: "HYPERSTAR-GIFT10000" },
  ],
};

export const segments = [
  {
    id: "clothing",
    name: "Clothing & Accessories",
    brands: [
      "Outfitters",
      "Breakout",
      "Levi's",
      "Khaadi",
      "J.",
      "Nike",
      "Adidas",
    ],
  },
  {
    id: "restaurants",
    name: "Restaurants & Cafes",
    brands: [
      "KFC",
      "McDonald's",
      "Pizza Hut",
      "Domino's",
      "Gloria Jeans",
      "OPT Pizzeria",
      "Hardee's",
    ],
  },
  {
    id: "pharmacies",
    name: "Pharmacies",
    brands: [
      "D-Watson",
      "Servaid",
      "EBCO",
      "Imtiaz Pharmacy",
      "Clinix",
      "Sehat",
      "DVAGO",
    ],
  },
  {
    id: "supermarkets",
    name: "Supermarkets",
    brands: [
      "Imtiaz",
      "Carrefour",
      "Al-Fatah",
      "Metro",
      "Chase Up",
      "Naheed",
      "Hyperstar",
    ],
  },
];

export { brandLogos, brandDescriptions, brandOffers };
