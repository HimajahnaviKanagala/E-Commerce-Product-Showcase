// Sample products with categories, ratings, variants, stock, discounts
const products = [
    {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: 79.99,
    originalPrice: 99.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
    category: "Electronics",
    rating: 4.5,
    reviews: 127,
    description: "Premium wireless headphones with noise cancellation and 30-hour battery life.",
    colors: ["Black", "White", "Blue"],
    sizes: ["One Size"],
    inStock: true,
  },
  {
    id: 3,
    name: "Smart Watch Series 7",
    price: 299.99,
    originalPrice: 399.99,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&h=500&fit=crop",
    category: "Electronics",
    rating: 4.8,
    reviews: 243,
    description: "Advanced smartwatch with health monitoring, GPS, and 7-day battery life.",
    colors: ["Space Gray", "Silver", "Gold"],
    sizes: ["38mm", "42mm"],
    inStock: true,
  },
  {
    id: 7,
    name: "Wireless Charging Pad",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?w=500&h=500&fit=crop",
    category: "Electronics",
    rating: 4.1,
    reviews: 134,
    description: "Fast wireless charging pad compatible with all Qi-enabled devices.",
    colors: ["Black", "White"],
    inStock: false,
  },
  {
    id: 9,
    name: "4K Webcam Pro",
    price: 149.99,
    originalPrice: 199.99,
    image: "https://plus.unsplash.com/premium_photo-1710961233810-5350d81d4b20?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8NGslMjB3ZWJjYW0lMjBwcm8lMjBpbWFnZXN8ZW58MHx8MHx8fDA%3D",
    category: "Electronics",
    rating: 4.6,
    reviews: 89,
    description: "Ultra HD webcam with auto-focus and built-in microphone for streaming.",
    colors: ["Black"],
    inStock: true,
  },
  {
    id: 10,
    name: "Gaming Mechanical Keyboard",
    price: 119.99,
    originalPrice: 159.99,
    image: "https://images.unsplash.com/photo-1595044426077-d36d9236d54a?w=500&h=500&fit=crop",
    category: "Electronics",
    rating: 4.7,
    reviews: 156,
    description: "RGB backlit mechanical keyboard with custom switches and programmable keys.",
    colors: ["Black", "White"],
    inStock: true,
  },
  {
    id: 11,
    name: "Bluetooth Speaker Portable",
    price: 59.99,
    originalPrice: 79.99,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop",
    category: "Electronics",
    rating: 4.3,
    reviews: 201,
    description: "Waterproof portable speaker with 20-hour battery and powerful bass.",
    colors: ["Black", "Blue", "Red"],
    inStock: true,
  },
  {
    id: 12,
    name: "USB-C Hub 7-in-1",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=500&h=500&fit=crop",
    category: "Electronics",
    rating: 4.4,
    reviews: 78,
    description: "Multi-port hub with HDMI, USB 3.0, SD card reader, and fast charging.",
    colors: ["Space Gray", "Silver"],
    inStock: true,
  },
  {
    id: 13,
    name: "Drone with 4K Camera",
    price: 399.99,
    originalPrice: 499.99,
    image: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=500&h=500&fit=crop",
    category: "Electronics",
    rating: 4.5,
    reviews: 112,
    description: "Professional drone with 4K video recording and GPS navigation.",
    colors: ["White", "Black"],
    inStock: true,
  },
  {
    id: 14,
    name: "Tablet 10.9 inch",
    price: 329.99,
    originalPrice: 399.99,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&h=500&fit=crop",
    category: "Electronics",
    rating: 4.6,
    reviews: 167,
    description: "High-resolution tablet with stylus support and all-day battery.",
    colors: ["Space Gray", "Silver", "Rose Gold"],
    sizes: ["64GB", "256GB", "512GB"],
    inStock: true,
  },
  {
    id: 15,
    name: "Noise Cancelling Earbuds",
    price: 179.99,
    originalPrice: 229.99,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&h=500&fit=crop",
    category: "Electronics",
    rating: 4.7,
    reviews: 298,
    description: "True wireless earbuds with active noise cancellation and transparency mode.",
    colors: ["White", "Black", "Space Gray"],
    inStock: true,
  },
  {
    id: 16,
    name: "Smart Home Hub",
    price: 99.99,
    image: "https://images.unsplash.com/photo-1667855766927-9d0c8fa1965a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c21hcnQlMjBob21lJTIwaHViJTIwaW1hZ2VzJTIwdW5kZXIlMjBlbGVjdHJvbmljcyUyMGNhdGVnb3J5fGVufDB8fDB8fHww",
    category: "Electronics",
    rating: 4.2,
    reviews: 143,
    description: "Voice-controlled smart home hub compatible with all major devices.",
    colors: ["Charcoal", "Glacier"],
    inStock: true,
  },
  {
    id: 17,
    name: "Wireless Gaming Mouse",
    price: 79.99,
    originalPrice: 99.99,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop",
    category: "Electronics",
    rating: 4.5,
    reviews: 234,
    description: "High-precision gaming mouse with customizable RGB lighting and 100-hour battery.",
    colors: ["Black", "White"],
    inStock: true,
  },

  // Clothing (12 items)
  {
    id: 2,
    name: "Organic Cotton T-Shirt",
    price: 24.99,
    originalPrice: 34.99,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
    category: "Clothing",
    rating: 4.2,
    reviews: 89,
    description: "Sustainable and comfortable organic cotton t-shirt in various colors.",
    colors: ["White", "Black", "Navy", "Gray"],
    sizes: ["XS", "S", "M", "L", "XL"],
    inStock: true,
  },
  {
    id: 8,
    name: "Denim Jacket",
    price: 79.99,
    originalPrice: 99.99,
    image: "https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTF8fGRlbmltJTIwamFja2V0JTIwaW1hZ2VzfGVufDB8fDB8fHww",
    category: "Clothing",
    rating: 4.4,
    reviews: 67,
    description: "Classic denim jacket with modern fit and vintage wash.",
    colors: ["Light Blue", "Dark Blue", "Black"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    inStock: true,
  },
  {
    id: 18,
    name: "Casual Hoodie",
    price: 49.99,
    originalPrice: 69.99,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=500&fit=crop",
    category: "Clothing",
    rating: 4.3,
    reviews: 145,
    description: "Comfortable pullover hoodie made from premium cotton blend.",
    colors: ["Gray", "Black", "Navy", "Burgundy"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    inStock: true,
  },
  {
    id: 19,
    name: "Slim Fit Jeans",
    price: 59.99,
    originalPrice: 79.99,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=500&fit=crop",
    category: "Clothing",
    rating: 4.1,
    reviews: 201,
    description: "Modern slim fit jeans with stretch fabric for all-day comfort.",
    colors: ["Dark Blue", "Light Blue", "Black"],
    sizes: ["28", "30", "32", "34", "36", "38"],
    inStock: true,
  },
  {
    id: 20,
    name: "Knit Sweater",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&h=500&fit=crop",
    category: "Clothing",
    rating: 4.6,
    reviews: 78,
    description: "Cozy cable-knit sweater perfect for cool weather.",
    colors: ["Cream", "Charcoal", "Forest Green"],
    sizes: ["XS", "S", "M", "L", "XL"],
    inStock: true,
  },
    {
    id: 21,
    name: "Athletic Shorts",
    price: 29.99,
    image: "https://plus.unsplash.com/premium_photo-1709043161250-d1333679363b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8QXRobGV0aWMlMjBzaG9ydHMlMjBpbWFnZXN8ZW58MHx8MHx8fDA%3D",
    category: "Clothing",
    rating: 4.4,
    reviews: 167,
    description: "Moisture-wicking athletic shorts with built-in liner.",
    colors: ["Black", "Navy", "Gray", "Red"],
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
  },
  {
    id: 22,
    name: "Flannel Shirt",
    price: 44.99,
    originalPrice: 59.99,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fEZsYW5uZWwlMjBzaGlydCUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D",
    category: "Clothing",
    rating: 4.5,
    reviews: 134,
    description: "Classic flannel shirt with button-down collar and chest pockets.",
    colors: ["Red Plaid", "Blue Plaid", "Green Plaid"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    inStock: true,
  },
  {
    id: 23,
    name: "Dress Pants",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&h=500&fit=crop",
    category: "Clothing",
    rating: 4.3,
    reviews: 89,
    description: "Professional dress pants with wrinkle-resistant fabric.",
    colors: ["Black", "Navy", "Charcoal"],
    sizes: ["30", "32", "34", "36", "38", "40"],
    inStock: true,
  },
  {
    id: 24,
    name: "Polo Shirt",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=500&h=500&fit=crop",
    category: "Clothing",
    rating: 4.2,
    reviews: 156,
    description: "Classic polo shirt with moisture-wicking performance fabric.",
    colors: ["White", "Navy", "Red", "Green"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    inStock: true,
  },
  {
    id: 25,
    name: "Winter Coat",
    price: 149.99,
    originalPrice: 199.99,
    image: "https://plus.unsplash.com/premium_photo-1737093820544-aad0af6b8538?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d2ludGVyJTIwY29hdCUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D",
    category: "Clothing",
    rating: 4.7,
    reviews: 201,
    description: "Insulated winter coat with water-resistant exterior and removable hood.",
    colors: ["Black", "Navy", "Forest Green"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    inStock: true,
  },
  {
    id: 26,
    name: "Running Leggings",
    price: 39.99,
    originalPrice: 54.99,
    image: "https://plus.unsplash.com/premium_photo-1726718625909-4d3ff0b7e7f3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8UnVubmluZyUyMGxlZ2dpbmdzJTIwaW1hZ2VzfGVufDB8fDB8fHww",
    category: "Clothing",
    rating: 4.4,
    reviews: 298,
    description: "High-waisted leggings with side pockets and squat-proof fabric.",
    colors: ["Black", "Navy", "Charcoal", "Purple"],
    sizes: ["XS", "S", "M", "L", "XL"],
    inStock: true,
  },
  {
    id: 27,
    name: "Blazer Jacket",
    price: 99.99,
    originalPrice: 129.99,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=500&fit=crop",
    category: "Clothing",
    rating: 4.5,
    reviews: 112,
    description: "Tailored blazer jacket perfect for professional and casual wear.",
    colors: ["Black", "Navy", "Gray"],
    sizes: ["XS", "S", "M", "L", "XL"],
    inStock: true,
  },

  // Home & Garden (12 items)
  {
    id: 4,
    name: "Ceramic Plant Pot Set",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500&h=500&fit=crop",
    category: "Home & Garden",
    rating: 4.3,
    reviews: 56,
    description: "Beautiful set of 3 ceramic plant pots with drainage holes and saucers.",
    colors: ["Terracotta", "White", "Black"],
    inStock: true,
  },
  {
    id: 28,
    name: "LED String Lights",
    price: 19.99,
    originalPrice: 29.99,
    image: "https://images.unsplash.com/photo-1707463863646-7a3e92ae948f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8TEVEJTIwc3RyaW5nJTIwbGlnaHRzJTIwaW1hZ2VzfGVufDB8fDB8fHww",
    category: "Home & Garden",
    rating: 4.5,
    reviews: 234,
    description: "Solar-powered LED string lights perfect for outdoor decoration.",
    colors: ["Warm White", "Cool White", "Multicolor"],
    inStock: true,
  },
  {
    id: 29,
    name: "Garden Tool Set",
    price: 49.99,
    originalPrice: 69.99,
    image: "https://plus.unsplash.com/premium_photo-1678457829001-fed083f72cb3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8R2FyZGVuJTIwdG9vbCUyMHNldCUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D",
    category: "Home & Garden",
    rating: 4.4,
    reviews: 167,
    description: "Complete 6-piece garden tool set with ergonomic handles.",
    inStock: true,
  },
  {
    id: 30,
    name: "Throw Pillow Set",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&h=500&fit=crop",
    category: "Home & Garden",
    rating: 4.2,
    reviews: 145,
    description: "Set of 2 decorative throw pillows with removable covers.",
    colors: ["Gray", "Beige", "Navy", "Emerald"],
    sizes: ["18x18", "20x20"],
    inStock: true,
  },
  {
    id: 31,
    name: "Bamboo Cutting Board",
    price: 24.99,
    image: "https://plus.unsplash.com/premium_photo-1675719068406-5c6f6e6113aa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8QmFtYm9vJTIwY3V0dGluZyUyMGJvYXJkJTIwaW1hZ2VzfGVufDB8fDB8fHww",
    category: "Home & Garden",
    rating: 4.6,
    reviews: 89,
    description: "Eco-friendly bamboo cutting board with juice groove and handle.",
    sizes: ["Small", "Medium", "Large"],
    inStock: true,
  },
  {
    id: 32,
    name: "Aromatherapy Diffuser",
    price: 59.99,
    originalPrice: 79.99,
    image: "https://images.unsplash.com/photo-1636737249734-f180af754ab8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8YXJvbWF0aGVyYXBoeSUyMGRpZmZ1c2VyJTIwaW1hZ2VzfGVufDB8fDB8fHww",
    category: "Home & Garden",
    rating: 4.7,
    reviews: 201,
    description: "Ultrasonic essential oil diffuser with LED lighting and timer.",
    colors: ["White", "Wood Grain", "Black"],
    inStock: true,
  },
  {
    id: 33,
    name: "Wall Mirror Set",
    price: 44.99,
    image: "https://plus.unsplash.com/premium_photo-1674165230814-5b619ce5e69b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8V2FsbCUyMG1pcnJvciUyMHNldCUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D",
    category: "Home & Garden",
    rating: 4.3,
    reviews: 78,
    description: "Set of 3 decorative wall mirrors in different sizes.",
    colors: ["Gold", "Silver", "Black"],
    inStock: true,
  },
  {
    id: 34,
    name: "Storage Ottoman",
    price: 69.99,
    originalPrice: 89.99,
    image: "https://images.unsplash.com/photo-1605199827899-facb3a0cad6f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3RvcmFnZSUyMG90dG9tYW4lMjBpbWFnZXN8ZW58MHx8MHx8fDA%3D",
    category: "Home & Garden",
    rating: 4.4,
    reviews: 134,
    description: "Multi-functional storage ottoman with tufted top and hidden compartment.",
    colors: ["Gray", "Navy", "Cream"],
    inStock: true,
  },
  {
    id: 35,
    name: "Table Lamp",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=500&h=500&fit=crop",
    category: "Home & Garden",
    rating: 4.5,
    reviews: 156,
    description: "Modern table lamp with adjustable brightness and USB charging port.",
    colors: ["Brass", "Black", "White"],
    inStock: true,
  },
  {
    id: 36,
    name: "Area Rug",
    price: 89.99,
    originalPrice: 119.99,
    image: "https://plus.unsplash.com/premium_photo-1725570034323-ad5378c55001?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fEFyZWElMjBydWclMjAlMjBpbWFnZXN8ZW58MHx8MHx8fDA%3D",
    category: "Home & Garden",
    rating: 4.2,
    reviews: 167,
    description: "Soft area rug with geometric pattern, perfect for living rooms.",
    colors: ["Gray", "Blue", "Cream"],
    sizes: ["5x7", "8x10", "9x12"],
    inStock: true,
  },
  {
    id: 37,
    name: "Herb Garden Kit",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=500&h=500&fit=crop",
    category: "Home & Garden",
    rating: 4.6,
    reviews: 298,
    description: "Indoor herb garden kit with seeds, pots, and growing medium.",
    inStock: true,
  },
  {
    id: 38,
    name: "Cozy Blanket",
    price: 54.99,
    originalPrice: 74.99,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=500&fit=crop",
    category: "Home & Garden",
    rating: 4.7,
    reviews: 234,
    description: "Ultra-soft fleece blanket perfect for cuddling on the couch.",
    colors: ["Gray", "Navy", "Burgundy", "Cream"],
    sizes: ["Throw", "Queen", "King"],
    inStock: true,
  },

  // Sports (12 items)
  {
    id: 5,
    name: "Yoga Mat Pro",
    price: 49.99,
    originalPrice: 69.99,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&h=500&fit=crop",
    category: "Sports",
    rating: 4.6,
    reviews: 178,
    description: "Professional-grade yoga mat with superior grip and cushioning.",
    colors: ["Purple", "Teal", "Pink", "Black"],
    sizes: ["Standard", "XL"],
    inStock: true,
  },
  {
    id: 39,
    name: "Resistance Bands Set",
    price: 24.99,
    originalPrice: 34.99,
    image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=500&h=500&fit=crop",
    category: "Sports",
    rating: 4.4,
    reviews: 201,
    description: "Complete resistance bands set with door anchor and exercise guide.",
    colors: ["Multi-color"],
    inStock: true,
  },
  {
    id: 40,
    name: "Adjustable Dumbbells",
    price: 199.99,
    originalPrice: 249.99,
    image: "https://images.unsplash.com/photo-1434596922112-19c563067271?w=500&h=500&fit=crop",
    category: "Sports",
    rating: 4.7,
    reviews: 145,
    description: "Space-saving adjustable dumbbells with quick-change weight system.",
    inStock: true,
  },
  {
    id: 41,
    name: "Running Shoes",
    price: 119.99,
    originalPrice: 149.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
    category: "Sports",
    rating: 4.5,
    reviews: 298,
    description: "Lightweight running shoes with responsive cushioning and breathable mesh.",
    colors: ["Black", "White", "Gray", "Blue"],
    sizes: ["7", "8", "9", "10", "11", "12"],
    inStock: true,
  },
  {
    id: 42,
    name: "Tennis Racket",
    price: 89.99,
    originalPrice: 119.99,
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&h=500&fit=crop",
    category: "Sports",
    rating: 4.3,
    reviews: 89,
    description: "Professional tennis racket with graphite frame and comfortable grip.",
    inStock: true,
  },
  {
    id: 43,
    name: "Gym Water Bottle",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500&h=500&fit=crop",
    category: "Sports",
    rating: 4.2,
    reviews: 267,
    description: "Insulated stainless steel water bottle with leak-proof lid.",
    colors: ["Black", "Blue", "Pink", "Green"],
    sizes: ["16oz", "24oz", "32oz"],
    inStock: true,
  },
  {
    id: 44,
    name: "Basketball",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=500&h=500&fit=crop",
    category: "Sports",
    rating: 4.6,
    reviews: 134,
    description: "Official size basketball with composite leather construction.",
    inStock: true,
  },
  {
    id: 45,
    name: "Foam Roller",
    price: 29.99,
    originalPrice: 39.99,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&h=500&fit=crop",
    category: "Sports",
    rating: 4.4,
    reviews: 178,
    description: "High-density foam roller for muscle recovery and injury prevention.",
    colors: ["Black", "Blue"],
    sizes: ["18 inch", "36 inch"],
    inStock: true,
  },
  {
    id: 46,
    name: "Cycling Helmet",
    price: 59.99,
    originalPrice: 79.99,
    image: "https://images.unsplash.com/photo-1591511275477-88f079d88154?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Q3ljbGluZyUyMGhlbG1ldCUyMCUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D",
    category: "Sports",
    rating: 4.5,
    reviews: 156,
    description: "Lightweight cycling helmet with adjustable fit and ventilation system.",
    colors: ["Black", "White", "Red"],
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
  },
  {
    id: 47,
    name: "Soccer Ball",
    price: 24.99,
    image: "https://plus.unsplash.com/premium_photo-1714573001873-05f00a16e450?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8U29jY2VyJTIwYmFsbCUyMCUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D",
    category: "Sports",
    rating: 4.3,
    reviews: 201,
    description: "FIFA-approved soccer ball with machine-stitched panels.",
    inStock: true,
  },
  {
    id: 48,
    name: "Jump Rope",
    price: 14.99,
    originalPrice: 19.99,
    image: "https://plus.unsplash.com/premium_photo-1672784158736-aed766276e82?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8anVtcCUyMHJvcGUlMjBpbWFnZXN8ZW58MHx8MHx8fDA%3D",
    category: "Sports",
    rating: 4.1,
    reviews: 145,
    description: "Adjustable jump rope with comfortable handles and tangle-free cord.",
    colors: ["Black", "Red", "Blue"],
    inStock: true,
  },
  {
    id: 49,
    name: "Workout Gloves",
    price: 19.99,
    image: "https://plus.unsplash.com/premium_photo-1672774661816-a547f889e167?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8d29ya291dCUyMGdsb3ZlcyUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D",
    category: "Sports",
    rating: 4.2,
    reviews: 89,
    description: "Padded workout gloves with wrist support and breathable fabric.",
    colors: ["Black", "Gray"],
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
  },

  // Books (12 items)
  {
    id: 6,
    name: "JavaScript Programming Guide",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1635220035700-f2d881d763c2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8SlMlMjBwcm9ncmFtbWluZyUyMGd1aWRlJTIwaW1hZ2VzfGVufDB8fDB8fHww",
    category: "Books",
    rating: 4.7,
    reviews: 92,
    description: "Comprehensive guide to modern JavaScript programming with practical examples.",
    inStock: true,
  },
  {
    id: 50,
    name: "React Development Handbook",
    price: 39.99,
    originalPrice: 49.99,
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&h=500&fit=crop",
    category: "Books",
    rating: 4.8,
    reviews: 156,
    description: "Complete guide to React development with hooks, context, and modern patterns.",
    inStock: true,
  },
  {
    id: 51,
    name: "Java for Beginners",
    price: 29.99,
    image: "https://media.istockphoto.com/id/2192254384/photo/java-programming-language-sign-on-computer-code.jpg?s=2048x2048&w=is&k=20&c=amLxkBPg7aefLxZn7fJ-vbQpdn43gXSXb5Kb31rsNtU=",
    category: "Books",
    rating: 4.5,
    reviews: 234,
    description: "Learn Java programming from scratch with hands-on projects.",
    inStock: true,
  },
  {
    id: 52,
    name: "Design Patterns Book",
    price: 44.99,
    originalPrice: 59.99,
    image: "https://images.unsplash.com/photo-1753784997616-b5517bad52a4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGRlc2lnbiUyMHBhdHRlcm4lMjBib29rcyUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D",
    category: "Books",
    rating: 4.6,
    reviews: 178,
    description: "Essential software design patterns explained with real-world examples.",
    inStock: true,
  },
  {
    id: 53,
    name: "Machine Learning Basics",
    price: 49.99,
    originalPrice: 64.99,
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500&h=500&fit=crop",
    category: "Books",
    rating: 4.4,
    reviews: 145,
    description: "Introduction to machine learning algorithms and practical applications.",
    inStock: true,
  },
  {
    id: 54,
    name: "Web Design Fundamentals",
    price: 32.99,
    image: "https://images.unsplash.com/photo-1561736778-92e52a7769ef?w=500&h=500&fit=crop",
    category: "Books",
    rating: 4.3,
    reviews: 201,
    description: "Modern web design principles, typography, and user experience.",
    inStock: true,
  },
  {
    id: 55,
    name: "Database Management",
    price: 42.99,
    originalPrice: 54.99,
    image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=500&h=500&fit=crop",
    category: "Books",
    rating: 4.5,
    reviews: 89,
    description: "Complete guide to SQL, NoSQL, and database design principles.",
    inStock: true,
  },
  {
    id: 56,
    name: "Cybersecurity Essentials",
    price: 37.99,
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=500&h=500&fit=crop",
    category: "Books",
    rating: 4.6,
    reviews: 167,
    description: "Fundamental cybersecurity concepts and practical security measures.",
    inStock: true,
  },
  {
    id: 57,
    name: "Mobile App Development",
    price: 41.99,
    originalPrice: 52.99,
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&h=500&fit=crop",
    category: "Books",
    rating: 4.4,
    reviews: 134,
    description: "Build native and cross-platform mobile applications from scratch.",
    inStock: true,
  },
  {
    id: 58,
    name: "Cloud Computing Guide",
    price: 38.99,
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500&h=500&fit=crop",
    category: "Books",
    rating: 4.7,
    reviews: 198,
    description: "Comprehensive guide to AWS, Azure, and Google Cloud Platform.",
    inStock: true,
  },
  {
    id: 59,
    name: "DevOps Practices",
    price: 45.99,
    originalPrice: 59.99,
    image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=500&h=500&fit=crop",
    category: "Books",
    rating: 4.5,
    reviews: 156,
    description: "Modern DevOps practices, CI/CD pipelines, and automation tools.",
    inStock: true,
  },
  {
    id: 60,
    name: "Artificial Intelligence",
    price: 52.99,
    originalPrice: 69.99,
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=500&h=500&fit=crop",
    category: "Books",
    rating: 4.8,
    reviews: 267,
    description: "Explore AI fundamentals, neural networks, and deep learning concepts.",
    inStock: true,
  },

];

// Cart state
let cart = {};
let cartOpen = false;
let wishlist = {};

// Add to Cart function
function addToCart(id) {
    if (!cart[id]) {
        cart[id] = { ...products.find(p => p.id === id), quantity: 1 };
    } else {
        cart[id].quantity++;
    }
    updateCartCount();
    showToast(" Item Added to cart!");
}

// Wishlist function
function toggleWishlist(id) {
    wishlist[id] = !wishlist[id];
    renderProducts();
    updateWishlistCount();
}

// Update cart count in header
function updateCartCount() {
    const count = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
}

// Update wishlist count in header
function updateWishlistCount() {
    const count = Object.values(wishlist).filter(Boolean).length;
    document.getElementById('wishlist-count').textContent = count;
}

// Toast notification
function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.style.opacity = 1;
    toast.style.display = 'block';
    setTimeout(() => {
        toast.style.opacity = 0;
        toast.style.display = 'none';
    }, 1500);
}

// Render products
function renderProducts(list = products) {
    const container = document.getElementById('products-container');
    container.innerHTML = '';
    list.forEach(product => {
        const isWishlisted = wishlist[product.id];
        container.innerHTML += `
            <div class="product-card" onclick="openModal(${product.id})">
                ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ""}
                <button class="product-wishlist-btn${isWishlisted ? ' active' : ''}" onclick="event.stopPropagation(); toggleWishlist(${product.id});">
                    ${isWishlisted ? '❤️' : '🤍'}
                </button>
                <img src="${product.image}" alt="${product.name}">
                <div class="product-name">${product.name}</div>
                <div class="product-rating">⭐ ${product.rating} (${product.reviews})</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-stock" style="color:${product.inStock ? '#27ae60' : '#e74c3c'}">
                    ${product.inStock ? "In Stock" : "Out of Stock"}
                </div>
                <button class="add-cart-btn" onclick="event.stopPropagation(); addToCart(${product.id});">Add to Cart</button>
            </div>
        `;
    });
}

// Toggle cart panel when cart icon is clicked
document.getElementById('cart-btn').addEventListener('click', function() {
    cartOpen = !cartOpen;
    document.getElementById('cart-panel').classList.toggle('open', cartOpen);
    renderCart();
});

// Render cart items in the cart panel
function renderCart() {
    const itemsDiv = document.getElementById('cart-items');
    const totalDiv = document.getElementById('cart-total');
    itemsDiv.innerHTML = '';
    let total = 0;
    Object.values(cart).forEach(item => {
        total += item.price * item.quantity;
        itemsDiv.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <div>${item.name}</div>
                    <div>$${item.price.toFixed(2)} x ${item.quantity}</div>
                </div>
                <div class="cart-item-actions">
                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button onclick="updateQuantity(${item.id}, -1)">-</button>
                    <button onclick="removeFromCart(${item.id})">🗑️</button>
                </div>
            </div>
        `;
    });
    let shipping = total >= 50 ? 0 : 4.99;
    totalDiv.innerHTML = `
        <div>Subtotal: $${total.toFixed(2)}</div>
        <div>Shipping: ${shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</div>
        <div><strong>Total: $${(total + shipping).toFixed(2)}</strong></div>
    `;
}

// Update quantity in cart
function updateQuantity(id, delta) {
    if (!cart[id]) return;
    cart[id].quantity += delta;
    if (cart[id].quantity <= 0) delete cart[id];
    updateCartCount();
    renderCart();
}

// Remove item from cart
function removeFromCart(id) {
    delete cart[id];
    updateCartCount();
    renderCart();
}

// Category filtering
document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        // Remove active class from all buttons
        document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        // Get category from button
        const category = btn.getAttribute('data-category');
        // Filter products
        if (category === 'all') {
            renderProducts(products);
        } else {
            // Normalize category for comparison
            renderProducts(products.filter(p => 
                p.category.toLowerCase() === category.toLowerCase()
            ));
        }
    });
});

// Real-time search functionality
document.getElementById('search-input').addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    // Get active category
    const activeBtn = document.querySelector('.category-btn.active');
    const category = activeBtn ? activeBtn.getAttribute('data-category') : 'all';
    let filtered = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm)
    );
    if (category !== 'all') {
        filtered = filtered.filter(product => 
            product.category.toLowerCase() === category.toLowerCase()
        );
    }
    renderProducts(filtered);
});

function openModal(id) {
    const modalBg = document.getElementById('modal-bg');
    const modalContent = document.getElementById('modal-content');
    const product = products.find(p => p.id === id);
    if (!product) return;
    modalContent.innerHTML = `
        <button class="modal-close" onclick="closeModal()">&times;</button>
        <img src="${product.image}" alt="${product.name}" style="width:100%;border-radius:12px;margin-bottom:1rem;">
        <h2>${product.name}</h2>
        <div class="product-rating">⭐ ${product.rating} (${product.reviews} reviews)</div>
        <div class="product-price">$${product.price.toFixed(2)}</div>
        <div class="product-stock" style="color:${product.inStock ? '#27ae60' : '#e74c3c'}">
            ${product.inStock ? "In Stock" : "Out of Stock"}
        </div>
        <p style="margin:1rem 0;">${product.description}</p>
        ${product.sizes ? `<div><strong>Sizes:</strong> ${product.sizes.join(', ')}</div>` : ""}
        <button class="add-cart-btn" onclick="addToCart(${product.id});closeModal();">Add to Cart</button>
    `;
    modalBg.style.display = 'flex';
}

function closeModal() {
    document.getElementById('modal-bg').style.display = 'none';
}

function closeCart() {
    document.getElementById('cart-panel').classList.remove('open');
    cartOpen = false;
}

// Place Order function
function placeOrder() {
    if (Object.keys(cart).length === 0) {
        showToast("Your cart is empty!");
        return;
    }
    cart = {};
    updateCartCount();
    renderCart();
    showToast("Order placed successfully!");
    closeCart();
}

// Initial render
renderProducts();
updateWishlistCount();

document.querySelector('.cta-btn').addEventListener('click', function() {
    document.querySelector('.products').scrollIntoView({ behavior: 'smooth' });
});