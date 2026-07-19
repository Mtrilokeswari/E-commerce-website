const products = [
  {
    id: 1,
    name: 'iPhone 16 Pro Max',
    price: 159999,
    category: 'Electronics',
    brand: 'Apple',
    rating: 4.9,
    reviews: 12800,
    stock: 35,
    discount: 8,
    description: 'Aerospace-grade titanium design, A18 Pro performance, and a pro-grade camera system for next-level photography.',
    image: 'https://images.unsplash.com/photo-1726587912109-3422e8f54741?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aXBob25lJTIwMTYlMjBwcm8lMjBtYXh8ZW58MHx8MHx8fDA%3D',
    badge: 'New',
    delivery: '1-2 Days',
    warranty: '1 Year Apple Warranty',
    colorVariants: ['Natural Titanium', 'Black Titanium', 'White Titanium'],
    imagePrompt: 'Apple iPhone 16 Pro Max in Natural Titanium on a premium white studio background, soft lighting, ultra-realistic product photography, 8K, front angle, glossy reflections.'
  },
  {
    id: 2,
    name: 'Samsung Galaxy S25 Ultra',
    price: 149999,
    category: 'Electronics',
    brand: 'Samsung',
    rating: 4.8,
    reviews: 9500,
    stock: 28,
    discount: 10,
    description: 'Flagship performance with a brilliant display, elite camera setup, and premium craftsmanship for everyday excellence.',
    image: 'https://rukminim2.flixcart.com/image/480/640/xif0q/mobile/f/j/t/-original-imahggetqzszzxqh.jpeg?q=90',
    badge: 'Best Seller',
    delivery: '1-2 Days',
    warranty: '1 Year Samsung Warranty',
    colorVariants: ['Titanium Black', 'Blue', 'Silver'],
    imagePrompt: 'Samsung Galaxy S25 Ultra smartphone on a minimalist dark studio backdrop, elegant lighting, ultra-realistic modern tech product shot.'
  },
  {
    id: 3,
    name: 'Apple AirPods Pro',
    price: 24999,
    category: 'Electronics',
    brand: 'Apple',
    rating: 4.8,
    reviews: 12200,
    stock: 60,
    discount: 15,
    description: 'Active noise cancellation, immersive audio, and a compact charging case tailored for all-day listening comfort.',
    image: 'https://media.tatacroma.com/Croma%20Assets/Communication/Headphones%20And%20Earphones/Images/317553_1_oDCnf4RIYr.png?updatedAt=1757512635211',
    badge: 'Trending',
    delivery: '1-2 Days',
    warranty: '1 Year Apple Warranty',
    colorVariants: ['White'],
    imagePrompt: 'Apple AirPods Pro in white on a premium clean background, soft shadows, realistic consumer electronics photography, high detail.'
  },
  {
    id: 4,
    name: 'Sony WH-1000XM6 Headphones',
    price: 39999,
    category: 'Electronics',
    brand: 'Sony',
    rating: 4.9,
    reviews: 8600,
    stock: 40,
    discount: 12,
    description: 'Studio-grade sound, intelligent noise control, and plush comfort for immersive music and calls anywhere.',
   image: 'https://m.media-amazon.com/images/I/71GtKNJjqkL._AC_UF350,350_QL80_.jpg',
    badge: 'Trending',
    delivery: '1-2 Days',
    warranty: '2 Year Sony Warranty',
    colorVariants: ['Black', 'Silver'],
    imagePrompt: 'Sony WH-1000XM6 wireless headphones on a premium soft gray background, editorial product photography, realistic luxury audio styling.'
  },
  {
    id: 5,
    name: 'Apple Watch Series 11',
    price: 49999,
    category: 'Electronics',
    brand: 'Apple',
    rating: 4.8,
    reviews: 7400,
    stock: 33,
    discount: 9,
    description: 'Health insights, fitness tracking, and a refined lightweight design that fits naturally into your everyday routine.',
   image: 'https://m.media-amazon.com/images/I/71roT3lDUvL._AC_UF1000,1000_QL80_.jpg',
    badge: 'Hot Deal',
    delivery: '1-2 Days',
    warranty: '1 Year Apple Warranty',
    colorVariants: ['Midnight', 'Starlight', 'Silver'],
    imagePrompt: 'Apple Watch Series 11 on a premium white surface with soft shadows, modern smart wearable photography, ultra-realistic and minimal.'
  },
  {
    id: 6,
    name: 'Dell XPS 15 Laptop',
    price: 139999,
    category: 'Electronics',
    brand: 'Dell',
    rating: 4.7,
    reviews: 6200,
    stock: 18,
    discount: 14,
    description: 'Ultra-portable premium laptop with a brilliant display, robust performance, and sleek minimalist styling.',
    image: 'https://platform.theverge.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/22964107/akrales_211015_4758_0067.jpg?quality=90&strip=all&crop=16.666666666667,0,66.666666666667,100',
    badge: 'Limited Edition',
    delivery: '2-3 Days',
    warranty: '1 Year Dell Warranty',
    colorVariants: ['Platinum Silver'],
    imagePrompt: 'Dell XPS 15 laptop on a premium desk setup, modern tech lifestyle photography, clean background, realistic product presentation.'
  },
  {
    id: 7,
    name: 'Logitech G Pro X Superlight',
    price: 12999,
    category: 'Electronics',
    brand: 'Logitech',
    rating: 4.9,
    reviews: 9800,
    stock: 90,
    discount: 10,
    description: 'Ultra-lightweight gaming mouse designed for speed, precision, and seamless control during competitive play.',
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80',
    badge: 'Best Seller',
    delivery: '1-2 Days',
    warranty: '2 Year Logitech Warranty',
    colorVariants: ['Black', 'White'],
    imagePrompt: 'Logitech G Pro X Superlight gaming mouse on a dark premium background, crisp lighting, ultra-realistic gaming accessory product shot.'
  },
  {
    id: 8,
    name: 'JBL Charge 6 Speaker',
    price: 14999,
    category: 'Electronics',
    brand: 'JBL',
    rating: 4.7,
    reviews: 5100,
    stock: 55,
    discount: 12,
    description: 'Powerful immersive audio, rugged portability, and deep bass for home setups, travel, and outdoor gatherings.',
    image: 'https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?auto=format&fit=crop&w=900&q=80',
    badge: 'Trending',
    delivery: '1-2 Days',
    warranty: '1 Year JBL Warranty',
    colorVariants: ['Black', 'Blue'],
    imagePrompt: 'JBL Charge 6 Bluetooth speaker on a premium lifestyle background, modern sound product photography, bright and energetic composition.'
  },
  {
    id: 9,
    name: 'Canon EOS R10',
    price: 89999,
    category: 'Electronics',
    brand: 'Canon',
    rating: 4.8,
    reviews: 4200,
    stock: 12,
    discount: 11,
    description: 'Mirrorless camera performance with creative flexibility, fast autofocus, and gorgeous image quality for professionals.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
    badge: 'Limited Edition',
    delivery: '2-3 Days',
    warranty: '2 Year Canon Warranty',
    colorVariants: ['Black'],
    imagePrompt: 'Canon EOS R10 mirrorless camera on a premium studio background, high-end photography product shot, realistic reflective surfaces and soft lighting.'
  },
  {
    id: 10,
    name: 'iPad Air',
    price: 59999,
    category: 'Electronics',
    brand: 'Apple',
    rating: 4.8,
    reviews: 7100,
    stock: 24,
    discount: 13,
    description: 'A lightweight tablet with stunning visuals, powerful performance, and Apple Pencil support for creativity and productivity.',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=80',
    badge: 'New',
    delivery: '1-2 Days',
    warranty: '1 Year Apple Warranty',
    colorVariants: ['Space Gray', 'Silver', 'Blue'],
    imagePrompt: 'Apple iPad Air tablet on a premium white desk, soft natural lighting, ultra-realistic modern tech product photography, clean composition.'
  },
  {
    id: 11,
    name: 'Lakme Absolute Foundation',
    price: 799,
    category: 'Beauty Products',
    brand: 'Lakme',
    rating: 4.4,
    reviews: 4200,
    stock: 110,
    discount: 18,
    description: 'Lightweight skin-perfecting foundation with a natural matte finish and long-wear comfort for everyday glam.',
    image: 'https://www.lakmesalon.in/cdn/shop/files/29689_H-8901030971129.jpg?v=1698992350&width=1946',
    badge: 'Best Seller',
    delivery: '2-3 Days',
    skinType: 'All Skin Types',
    colorVariants: ['Porcelain', 'Warm Beige', 'Honey'],
    imagePrompt: 'Lakme Absolute foundation bottle and compact on a luxurious beauty background, soft studio lighting, realistic skincare product photography, premium cosmetic styling.'
  },
  {
    id: 12,
    name: 'Maybelline Super Stay Lipstick',
    price: 599,
    category: 'Beauty Products',
    brand: 'Maybelline',
    rating: 4.5,
    reviews: 3800,
    stock: 140,
    discount: 20,
    description: 'Rich color payoff, velvety texture, and long-lasting wear designed to stay fresh from morning to evening.',
    image: 'https://static.beautytocare.com/media/catalog/product/m/a/maybelline-superstay-matte-ink-liquid-lipstick-65-seductress-5ml.jpg',
badge: 'Hot Deal',
    delivery: '2-3 Days',
    skinType: 'All Skin Types',
    colorVariants: ['Berry', 'Rose', 'Nude'],
    imagePrompt: 'Maybelline Super Stay lipstick in vibrant shades arranged on a soft pink beauty background, premium cosmetic product photography, realistic and elegant.'
  },
  {
    id: 13,
    name: 'Mamaearth Rice Face Wash',
    price: 399,
    category: 'Beauty Products',
    brand: 'Mamaearth',
    rating: 4.3,
    reviews: 3100,
    stock: 95,
    discount: 15,
    description: 'Gentle daily face wash infused with rice extract to cleanse, comfort, and brighten your skin naturally.',
    image: 'https://rkcosmetic.in/wp-content/uploads/2025/08/product-jpeg-1000x1000-3.webp',
    badge: 'Trending',
    delivery: '2-3 Days',
    skinType: 'Sensitive Skin',
    colorVariants: ['Natural'],
    imagePrompt: 'Mamaearth rice face wash bottle on a fresh botanical background, soft natural lighting, premium skincare product shot, realistic texture and packaging.'
  },
  {
    id: 14,
    name: 'Cetaphil Gentle Skin Cleanser',
    price: 549,
    category: 'Beauty Products',
    brand: 'Cetaphil',
    rating: 4.6,
    reviews: 5200,
    stock: 120,
    discount: 12,
    description: 'A dermatologist-recommended cleanser that removes impurities delicately while keeping the skin soft and balanced.',
    image: 'http://www.cosmosentials.com/cdn/shop/files/cetaphil-gentle-exfoliating-sa-cleanser-6860668.png?v=1772523816',
    badge: 'Best Seller',
    delivery: '2-3 Days',
    skinType: 'Dry to Sensitive Skin',
    colorVariants: ['Original'],
    imagePrompt: 'Cetaphil gentle skin cleanser bottle on a minimal skincare backdrop, elegant studio lighting, realistic cosmetic photography with premium packaging.'
  },
  {
    id: 15,
    name: 'Minimalist Vitamin C Serum',
    price: 699,
    category: 'Beauty Products',
    brand: 'Minimalist',
    rating: 4.5,
    reviews: 2900,
    stock: 75,
    discount: 16,
    description: 'Potent vitamin C serum that helps brighten skin tone, improve clarity, and support a healthy glow.',
    image: 'https://img.thecdn.in/365412/minimalist-2-alpha-arbutin-face-serum-30-ml-with-1757416763722_SKU-12279_0.jpg?width=600&format=webp',
    badge: 'Trending',
    delivery: '2-3 Days',
    skinType: 'Normal to Oily Skin',
    colorVariants: ['Transparent'],
    imagePrompt: 'Minimalist Vitamin C serum bottle on a modern skincare background, soft lighting, premium beauty product photography, realistic high detail.'
  },
  {
    id: 16,
    name: 'L’Oréal Paris Shampoo',
    price: 449,
    category: 'Beauty Products',
    brand: 'L’Oréal Paris',
    rating: 4.4,
    reviews: 2600,
    stock: 100,
    discount: 14,
    description: 'Nourishing shampoo formulated to gently cleanse hair while leaving it smooth, shiny, and beautifully manageable.',
   image: 'https://images-static.nykaa.com/media/catalog/product/a/c/ace06428901526588985_12.jpg?tr=w-500',
    badge: 'New',
    delivery: '2-3 Days',
    skinType: 'All Hair Types',
    colorVariants: ['Rose', 'Gold'],
    imagePrompt: 'L’Oréal Paris shampoo bottle on a chic beauty backdrop, polished packaging, realistic cosmetic photography, soft luxe lighting.'
  },
  {
    id: 17,
    name: 'Nivea Soft Body Lotion',
    price: 299,
    category: 'Beauty Products',
    brand: 'Nivea',
    rating: 4.6,
    reviews: 4500,
    stock: 130,
    discount: 13,
    description: 'Moisturizing body lotion with jojoba oil and vitamin E for soft, supple skin after every shower.',
    image: 'https://media6.ppl-media.com/tr:h-750,w-750,c-at_max,dpr-2,q-40/static/img/product/368285/nivea-nourishing-body-milk-l-and-soft-moisturizing-cream_1_display_1698651440_d23bc2cf.jpg',
    badge: 'Best Seller',
    delivery: '2-3 Days',
    skinType: 'Dry Skin',
    colorVariants: ['Classic'],
    imagePrompt: 'Nivea soft body lotion bottle on a soft pastel skincare background, realistic product photography, premium beauty styling, detailed texture.'
  },
  {
    id: 18,
    name: 'The Derma Co Sunscreen',
    price: 599,
    category: 'Beauty Products',
    brand: 'The Derma Co',
    rating: 4.7,
    reviews: 3400,
    stock: 88,
    discount: 17,
    description: 'Broad-spectrum sunscreen that protects against sun damage while keeping the skin comfortable, light, and matte.',
    image: 'https://smytten-image.gumlet.io/discover_product/1732020287_DTDC0137AB11-D1.jpg',
    badge: 'Trending',
    delivery: '2-3 Days',
    skinType: 'Oily to Combination Skin',
    colorVariants: ['Transparent'],
    imagePrompt: 'The Derma Co sunscreen bottle and tube on a radiant skincare backdrop, premium cosmetic product photography, soft lighting and realistic details.'
  },
  {
    id: 19,
    name: 'Plum Green Tea Moisturizer',
    price: 499,
    category: 'Beauty Products',
    brand: 'Plum',
    rating: 4.5,
    reviews: 2700,
    stock: 82,
    discount: 15,
    description: 'Gel-cream moisturizer that hydrates deeply and calms the skin with green tea and niacinamide.',
   image: 'https://m.media-amazon.com/images/I/41wT-0qMdgL.jpg',
    badge: 'New',
    delivery: '2-3 Days',
    skinType: 'Combination Skin',
    colorVariants: ['Green'],
    imagePrompt: 'Plum Green Tea moisturizer jar on a clean modern skincare background, premium beauty product photography, soft lighting and realistic texture.'
  },
  {
    id: 20,
    name: 'Dove Deep Moisture Body Wash',
    price: 329,
    category: 'Beauty Products',
    brand: 'Dove',
    rating: 4.6,
    reviews: 4100,
    stock: 140,
    discount: 11,
    description: 'Creamy body wash with nourishing care that leaves your skin feeling refreshed, smooth, and comforted after every rinse.',
    image: 'https://www.samyaksupermart.com/cdn/shop/files/41B_XvtqCwL._SL1000.jpg?v=1745407188',
    badge: 'Best Seller',
    delivery: '2-3 Days',
    skinType: 'Dry Skin',
    colorVariants: ['White'],
    imagePrompt: 'Dove body wash bottle on a clean spa-inspired background, premium skincare product photography, soft natural lighting and realistic packaging.'
  },
  {
    id: 21,
    name: 'Leather Wallet',
    price: 3499,
    category: 'Accessories',
    brand: 'Hidesign',
    rating: 4.6,
    reviews: 1800,
    stock: 68,
    discount: 12,
    description: 'Premium handcrafted leather wallet with multiple compartments and a refined silhouette for everyday carry.',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=80',
    badge: 'New',
    delivery: '1-2 Days',
    colorVariants: ['Tan', 'Black', 'Brown'],
    imagePrompt: 'Luxury leather wallet on a premium brown desk background, editorial accessory photography, soft shadows, realistic texture and craftsmanship.'
  },
  {
    id: 22,
    name: 'Smart Backpack',
    price: 5999,
    category: 'Accessories',
    brand: 'Samsonite',
    rating: 4.7,
    reviews: 2400,
    stock: 50,
    discount: 10,
    description: 'Structured travel backpack with smart compartments, padded comfort, and a sleek premium finish for work and travel.',
    image: 'https://m.media-amazon.com/images/I/61jatsZsI3L._AC_UY1000_.jpg',
    badge: 'Best Seller',
    delivery: '1-2 Days',
    colorVariants: ['Black', 'Navy'],
    imagePrompt: 'Premium smart backpack on a modern travel background, luxury accessory photography, clean composition, realistic fabric texture.'
  },
  {
    id: 23,
    name: 'Polarized Sunglasses',
    price: 12999,
    category: 'Accessories',
    brand: 'Ray-Ban',
    rating: 4.8,
    reviews: 3200,
    stock: 44,
    discount: 9,
    description: 'Stylish polarized sunglasses designed to elevate your look while reducing glare and enhancing comfort outdoors.',
    image: 'http://www.glassesindia.com/cdn/shop/files/rn-image_picker_lib_temp_20073e81-1071-41ae-ab3e-bd7be9f6d8f6.jpg?v=1758191466',
    badge: 'Trending',
    delivery: '1-2 Days',
    colorVariants: ['Black', 'Tortoise'],
    imagePrompt: 'Ray-Ban polarized sunglasses on a bright premium background, fashion accessory photography, soft shadows, realistic reflective lens detail.'
  },
  {
    id: 24,
    name: 'Wrist Watch',
    price: 8499,
    category: 'Accessories',
    brand: 'Fossil',
    rating: 4.5,
    reviews: 1700,
    stock: 37,
    discount: 8,
    description: 'Minimalist wrist watch with a polished finish and versatile design that works effortlessly from office to weekend.',
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80',
    badge: 'New',
    delivery: '1-2 Days',
    colorVariants: ['Silver', 'Black'],
    imagePrompt: 'Fossil wrist watch on a premium minimal background, luxury accessory photography, clean composition, soft reflections and realistic metal finish.'
  },
  {
    id: 25,
    name: 'Wireless Power Bank',
    price: 3999,
    category: 'Accessories',
    brand: 'Anker',
    rating: 4.7,
    reviews: 1500,
    stock: 80,
    discount: 11,
    description: 'Compact wireless power bank offering fast charging, durable build quality, and dependable backup power on the move.',
    image: 'https://www.ugreenindia.com/cdn/shop/files/51xFD7kdOWL._AC_SL1500.jpg?v=1763832622&width=1214',
    badge: 'Hot Deal',
    delivery: '1-2 Days',
    colorVariants: ['Black', 'White'],
    imagePrompt: 'Anker wireless power bank on a premium tech background, modern accessory photography, crisp shadows, realistic product styling.'
  },
  {
    id: 26,
    name: 'Men\'s Hoodie',
    price: 2499,
    category: 'Fashion',
    brand: 'Puma',
    rating: 4.6,
    reviews: 2200,
    stock: 72,
    discount: 15,
    description: 'Soft premium hoodie with a relaxed fit, cozy texture, and everyday style crafted for all-day comfort.',
    image: 'https://image.cdn.shpy.in/352617/puma-hoodies-1707826754719_SKU-4825_0.jpg?format=webp',
    badge: 'Trending',
    delivery: '1-2 Days',
    colorVariants: ['Black', 'Grey', 'Navy'],
    imagePrompt: 'Mens premium hoodie on a clean lifestyle background, modern fashion photography, soft fabric texture, realistic editorial product styling.'
  },
  {
    id: 27,
    name: 'Women\'s Sneakers',
    price: 4999,
    category: 'Fashion',
    brand: 'Nike',
    rating: 4.7,
    reviews: 2600,
    stock: 64,
    discount: 12,
    description: 'Breathable cushioned sneakers with a clean silhouette that blends comfort, versatility, and modern streetwear style.',
    image: 'https://assets.ajio.com/medias/sys_master/root/20240220/JIUb/65d4cac205ac7d77bb6a5cd2/-1117Wx1400H-469581310-black-MODEL.jpg',
    badge: 'Best Seller',
    delivery: '1-2 Days',
    colorVariants: ['White', 'Rose', 'Black'],
    imagePrompt: 'Women’s premium sneakers on a minimal fashion background, lifestyle product photography, soft shadows, realistic sneaker texture.'
  },
  {
    id: 28,
    name: 'Denim Jacket',
    price: 3499,
    category: 'Fashion',
    brand: 'Levis',
    rating: 4.5,
    reviews: 1900,
    stock: 58,
    discount: 10,
    description: 'Classic denim jacket with a tailored fit, durable finish, and iconic styling for everyday layering.',
    image: 'https://i.ebayimg.com/images/g/2TYAAOSwW8lkCl-y/s-l1200.jpg',
    badge: 'New',
    delivery: '1-2 Days',
    colorVariants: ['Blue', 'Black'],
    imagePrompt: 'Classic denim jacket on a clean urban fashion background, premium apparel photography, realistic texture and soft shadows.'
  },
  {
    id: 29,
    name: 'Casual T-Shirt',
    price: 1499,
    category: 'Fashion',
    brand: 'H&M',
    rating: 4.4,
    reviews: 2100,
    stock: 90,
    discount: 14,
    description: 'Soft everyday tee with a polished fit, breathable fabric, and effortless style that works anywhere.',
    image: 'https://tse4.mm.bing.net/th/id/OIP.7tfZwvb7hD-R1i4iy0I0jgHaJ4?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
    badge: 'Hot Deal',
    delivery: '1-2 Days',
    colorVariants: ['White', 'Black', 'Olive'],
    imagePrompt: 'Casual premium t-shirt folded on a clean minimalist background, modern apparel product photography, realistic fabric texture.'
  },
  {
    id: 30,
    name: 'Running Shoes',
    price: 5999,
    category: 'Fashion',
    brand: 'Adidas',
    rating: 4.8,
    reviews: 3000,
    stock: 66,
    discount: 13,
    description: 'Lightweight running shoes with responsive cushioning and a streamlined build designed for active comfort.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    badge: 'Trending',
    delivery: '1-2 Days',
    colorVariants: ['Grey', 'Black', 'Blue'],
    imagePrompt: 'Premium running shoes on a modern sports background, high-end athletic product photography, realistic cushioning and dynamic composition.'
  }
];

const state = {
  category: 'All',
  search: '',
  sort: 'featured',
  cart: [],
  wishlist: [],
  darkMode: false,
};

const categoryButtonsContainer = document.getElementById('categoryButtons');
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const cartCount = document.getElementById('cartCount');
const wishlistCount = document.getElementById('wishlistCount');
const cartSidebar = document.getElementById('cartSidebar');
const wishlistSidebar = document.getElementById('wishlistSidebar');
const overlay = document.getElementById('overlay');
const productModal = document.getElementById('productModal');
const modalBody = document.getElementById('modalBody');
const toastContainer = document.getElementById('toastContainer');
const themeToggle = document.getElementById('themeToggle');
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');
const cartToggle = document.getElementById('cartToggle');
const wishlistToggle = document.getElementById('wishlistToggle');
const closeCart = document.getElementById('closeCart');
const closeWishlist = document.getElementById('closeWishlist');
const closeModal = document.getElementById('closeModal');
const cartItems = document.getElementById('cartItems');
const wishlistItems = document.getElementById('wishlistItems');
const subtotalEl = document.getElementById('subtotal');
const taxEl = document.getElementById('tax');
const deliveryEl = document.getElementById('delivery');
const grandTotalEl = document.getElementById('grandTotal');

function init() {
  loadState();
  renderCategories();
  renderProducts();
  renderCart();
  renderWishlist();
  updateCounters();
  bindEvents();
  initReveal();
  applyTheme();
}

function loadState() {
  const storedCart = localStorage.getItem('novastore-cart');
  const storedWishlist = localStorage.getItem('novastore-wishlist');
  const storedTheme = localStorage.getItem('novastore-theme');

  // Load saved cart and wishlist data from localStorage to keep the user's session persistent.
  if (storedCart) {
    try {
      state.cart = JSON.parse(storedCart);
    } catch (error) {
      state.cart = [];
    }
  }
  if (storedWishlist) {
    try {
      state.wishlist = JSON.parse(storedWishlist);
    } catch (error) {
      state.wishlist = [];
    }
  }
  if (storedTheme) {
    state.darkMode = storedTheme === 'dark';
  }
}

function saveState() {
  // Save both cart and wishlist state so the user always sees the same items after refresh.
  localStorage.setItem('novastore-cart', JSON.stringify(state.cart));
  localStorage.setItem('novastore-wishlist', JSON.stringify(state.wishlist));
  localStorage.setItem('novastore-theme', state.darkMode ? 'dark' : 'light');
}

function renderCategories() {
  const categories = ['All', ...new Set(products.map((product) => product.category))];
  categoryButtonsContainer.innerHTML = categories
    .map((category) => `<button class="category-btn btn-ripple ${state.category === category ? 'active' : ''}" data-category="${category}">${category}</button>`)
    .join('');
}

function renderProducts() {
  const filtered = getFilteredProducts();

  if (!filtered.length) {
    productsGrid.innerHTML = `
      <div class="empty-state">
        <h3>No Product Found</h3>
        <p>Try a different search or category filter.</p>
      </div>
    `;
    return;
  }

  productsGrid.innerHTML = filtered
    .map((product) => {
      const isWishlisted = state.wishlist.includes(product.id);
      return `
        <article class="product-card reveal" data-product-id="${product.id}">
          <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy" />
            <span class="discount-pill">-${product.discount}%</span>
            <span class="badge-pill">${product.badge}</span>
            <button class="heart-btn btn-ripple ${isWishlisted ? 'active' : ''}" data-action="toggle-wishlist" data-id="${product.id}" aria-label="Toggle wishlist">${isWishlisted ? '♥' : '♡'}</button>
          </div>
          <div class="product-body">
            <div class="product-top">
              <div>
                <p class="product-brand">${product.brand}</p>
                <h3 class="product-name">${product.name}</h3>
              </div>
              <span class="product-price">₹${product.price.toLocaleString('en-IN')}</span>
            </div>
            <div class="product-meta">
              <span>${product.category}</span>
              <span class="rating">★ ${product.rating}</span>
            </div>
            <div class="product-highlight-row">
              <span>${product.reviews.toLocaleString('en-IN')} reviews</span>
              <span>${product.stock} in stock</span>
            </div>
            <p class="product-description">${product.description}</p>
            <div class="product-actions">
              <div class="delivery-pill">⚡ ${product.delivery}</div>
              <button class="btn btn-primary btn-ripple" data-action="add-to-cart" data-id="${product.id}">Add to Cart</button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  initReveal();
}

function getFilteredProducts() {
  const searchTerm = state.search.toLowerCase();
  const filtered = products.filter((product) => {
    const matchesCategory = state.category === 'All' || product.category === state.category;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  return filtered.sort((a, b) => {
    switch (state.sort) {
      case 'priceLow':
        return a.price - b.price;
      case 'priceHigh':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return b.id - a.id;
      default:
        return 0;
    }
  });
}

function bindEvents() {
  searchInput.addEventListener('input', (event) => {
    state.search = event.target.value;
    renderProducts();
  });

  sortSelect.addEventListener('change', (event) => {
    state.sort = event.target.value;
    renderProducts();
  });

  categoryButtonsContainer.addEventListener('click', (event) => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    state.category = button.dataset.category;
    renderCategories();
    renderProducts();
  });

  productsGrid.addEventListener('click', (event) => {
    const actionButton = event.target.closest('[data-action]');
    if (!actionButton) {
      const card = event.target.closest('[data-product-id]');
      if (card) openModal(Number(card.dataset.productId));
      return;
    }

    const productId = Number(actionButton.dataset.id);
    if (actionButton.dataset.action === 'add-to-cart') {
      addToCart(productId);
      return;
    }

    if (actionButton.dataset.action === 'toggle-wishlist') {
      toggleWishlist(productId);
    }
  });

  themeToggle.addEventListener('click', () => {
    state.darkMode = !state.darkMode;
    applyTheme();
    saveState();
  });

  mobileToggle.addEventListener('click', () => {
    document.body.classList.toggle('nav-open');
  });

  cartToggle.addEventListener('click', () => {
    openCart();
  });

  wishlistToggle.addEventListener('click', () => {
    openWishlist();
  });

  closeCart.addEventListener('click', () => {
    closeCartSidebar();
  });

  closeWishlist.addEventListener('click', () => {
    closeWishlistSidebar();
  });

  overlay.addEventListener('click', () => {
    closeCartSidebar();
    closeWishlistSidebar();
    closeModalWindow();
  });

  closeModal.addEventListener('click', closeModalWindow);

  cartItems.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;

    const productId = Number(button.dataset.id);
    if (button.dataset.action === 'increase') {
      updateCartQuantity(productId, 1);
    } else if (button.dataset.action === 'decrease') {
      updateCartQuantity(productId, -1);
    } else if (button.dataset.action === 'remove') {
      removeFromCart(productId);
    }
  });

  wishlistItems.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;

    const productId = Number(button.dataset.id);
    if (button.dataset.action === 'move-to-cart') {
      moveWishlistItemToCart(productId);
    } else if (button.dataset.action === 'remove-wishlist') {
      removeFromWishlist(productId);
    }
  });

  document.addEventListener('click', (event) => {
    const button = event.target.closest('.btn-ripple');
    if (button) {
      createRipple(event, button);
    }
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      document.body.classList.remove('nav-open');
    });
  });

  document.querySelector('.newsletter').addEventListener('submit', (event) => {
    event.preventDefault();
    showToast('Thanks for joining the NovaStore list.', 'success');
  });

  document.querySelector('.checkout-btn').addEventListener('click', () => {
    if (!state.cart.length) {
      showToast('Your cart is empty.', 'error');
      return;
    }
    showToast('Checkout is ready to launch.', 'success');
  });
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  // The first click should push a single item with quantity 1.
  // Every later click on the same product should only increment its quantity.
  const existingItem = state.cart.find((item) => item.id === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    state.cart.push({ ...product, quantity: 1 });
  }

  saveState();
  renderCart();
  renderWishlist();
  updateCounters();
  showToast(`${product.name} added to cart`, 'success');
}

function updateCartQuantity(productId, change) {
  const item = state.cart.find((entry) => entry.id === productId);
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    state.cart = state.cart.filter((entry) => entry.id !== productId);
  }

  saveState();
  renderCart();
  updateCounters();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((entry) => entry.id !== productId);
  saveState();
  renderCart();
  updateCounters();
}

function formatCurrency(value) {
  // Keep every cart amount in Indian Rupees so the store uses one currency consistently.
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(value);
}

function renderCart() {
  if (!state.cart.length) {
    cartItems.innerHTML = `
      <div class="empty-state">
        <img src="images/empty-cart.svg" alt="Empty cart" />
        <h3>Your cart is empty</h3>
        <p>Add a few premium pieces and they will appear here.</p>
      </div>
    `;
    updateSummary();
    return;
  }

  cartItems.innerHTML = state.cart
    .map((item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div style="flex:1;">
          <h4>${item.name}</h4>
          <p>${formatCurrency(item.price)} each</p>
          <div class="quantity-controls">
            <button class="qty-btn btn-ripple" data-action="decrease" data-id="${item.id}">-</button>
            <span>${item.quantity}</span>
            <button class="qty-btn btn-ripple" data-action="increase" data-id="${item.id}">+</button>
          </div>
          <div class="product-actions" style="margin-top:10px;">
            <strong>${formatCurrency(item.price * item.quantity)}</strong>
            <button class="text-link" data-action="remove" data-id="${item.id}">Remove</button>
          </div>
        </div>
      </div>
    `)
    .join('');

  updateSummary();
}

function updateSummary() {
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const delivery = subtotal > 0 ? 24 : 0;
  const grandTotal = subtotal + tax + delivery;

  subtotalEl.textContent = formatCurrency(subtotal);
  taxEl.textContent = formatCurrency(tax);
  deliveryEl.textContent = formatCurrency(delivery);
  grandTotalEl.textContent = formatCurrency(grandTotal);
}

function updateCounters() {
  const cartTotal = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistTotal = state.wishlist.length;

  syncBadge(cartCount, cartTotal);
  syncBadge(wishlistCount, wishlistTotal);
}

function syncBadge(badgeElement, count) {
  const normalizedCount = count > 99 ? 99 : count;
  const displayCount = count > 99 ? '99+' : String(normalizedCount);

  badgeElement.textContent = displayCount;
  badgeElement.classList.remove('hidden');
  badgeElement.classList.remove('bump');
  badgeElement.classList.remove('is-single', 'is-multi', 'is-limit');

  if (count >= 100) {
    badgeElement.classList.add('is-limit');
  } else if (count >= 10) {
    badgeElement.classList.add('is-multi');
  } else {
    badgeElement.classList.add('is-single');
  }

  void badgeElement.offsetWidth;
  badgeElement.classList.add('bump');
}

function renderWishlist() {
  if (!state.wishlist.length) {
    wishlistItems.innerHTML = `
      <div class="empty-state">
        <h3>Your wishlist is empty</h3>
        <p>Save a few premium pieces and they will appear here.</p>
      </div>
    `;
    return;
  }

  wishlistItems.innerHTML = state.wishlist
    .map((productId) => {
      const product = products.find((item) => item.id === productId);
      if (!product) return '';

      return `
        <div class="cart-item">
          <img src="${product.image}" alt="${product.name}" />
          <div style="flex:1;">
            <h4>${product.name}</h4>
            <p>₹${product.price.toLocaleString('en-IN')}</p>
            <div class="product-actions" style="margin-top:10px;">
              <button class="btn btn-primary btn-ripple" data-action="move-to-cart" data-id="${product.id}">Move to Cart</button>
              <button class="text-link" data-action="remove-wishlist" data-id="${product.id}">Remove</button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');
}

function toggleWishlist(productId) {
  const isAlreadySaved = state.wishlist.includes(productId);

  if (isAlreadySaved) {
    state.wishlist = state.wishlist.filter((id) => id !== productId);
    showToast('Removed from wishlist', 'success');
  } else {
    state.wishlist.push(productId);
    showToast('Added to wishlist', 'success');
  }

  saveState();
  updateCounters();
  renderProducts();
  renderWishlist();
}

function removeFromWishlist(productId) {
  state.wishlist = state.wishlist.filter((id) => id !== productId);
  saveState();
  updateCounters();
  renderProducts();
  renderWishlist();
  showToast('Removed from wishlist', 'success');
}

function moveWishlistItemToCart(productId) {
  addToCart(productId);
  removeFromWishlist(productId);
  openCart();
}

function openCart() {
  document.body.classList.remove('wishlist-open');
  document.body.classList.add('cart-open');
}

function closeCartSidebar() {
  document.body.classList.remove('cart-open');
}

function openWishlist() {
  document.body.classList.remove('cart-open');
  document.body.classList.add('wishlist-open');
}

function closeWishlistSidebar() {
  document.body.classList.remove('wishlist-open');
}

function openModal(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  modalBody.innerHTML = `
    <div class="modal-body">
      <img src="${product.image}" alt="${product.name}" />
      <div class="modal-details">
        <p class="eyebrow">${product.brand} • ${product.category}</p>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-meta">
          <span class="rating">★ ${product.rating} • ${product.reviews.toLocaleString('en-IN')} reviews</span>
          <span class="product-price">₹${product.price.toLocaleString('en-IN')}</span>
        </div>
        <div class="product-highlight-row">
          <span>${product.stock} in stock</span>
          <span>${product.discount}% off</span>
        </div>
        <div class="product-highlight-row">
          <span>⚡ ${product.delivery}</span>
          <span>${product.warranty ? product.warranty : product.skinType || 'Free Return'}</span>
        </div>
        <div class="product-highlight-row">
          <span>Colors: ${product.colorVariants ? product.colorVariants.join(', ') : 'Available'}</span>
        </div>
        <div class="hero-actions">
          <button class="btn btn-primary btn-ripple" data-action="add-to-cart" data-id="${product.id}">Add to Cart</button>
          <button class="btn btn-secondary btn-ripple" data-action="toggle-wishlist" data-id="${product.id}">Wishlist</button>
        </div>
      </div>
    </div>
  `;

  document.body.classList.add('modal-open');
  document.body.classList.remove('cart-open');
}

function closeModalWindow() {
  document.body.classList.remove('modal-open');
}

function applyTheme() {
  document.body.classList.toggle('dark', state.darkMode);
  const themeIcon = themeToggle.querySelector('.theme-icon');
  themeIcon.textContent = state.darkMode ? '🌙' : '☀️';
  saveState();
}

function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 2200);
}

function createRipple(event, button) {
  const ripple = document.createElement('span');
  const rect = button.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = `${event.clientX - rect.left}px`;
  ripple.style.top = `${event.clientY - rect.top}px`;
  ripple.className = 'ripple';
  button.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
}

function initReveal() {
  const reveals = document.querySelectorAll('.reveal');

  reveals.forEach((element) => {
    element.classList.add('visible');
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.16 }
    );

    reveals.forEach((element) => observer.observe(element));
  }
}

window.addEventListener('DOMContentLoaded', init);

window.addEventListener('click', (event) => {
  if (event.target === productModal) {
    closeModalWindow();
  }
});

window.addEventListener('click', (event) => {
  const modalAction = event.target.closest('#productModal [data-action]');
  if (!modalAction) return;

  const productId = Number(modalAction.dataset.id);
  if (modalAction.dataset.action === 'add-to-cart') {
    addToCart(productId);
    closeModalWindow();
    openCart();
  } else if (modalAction.dataset.action === 'toggle-wishlist') {
    toggleWishlist(productId);
  }
});
