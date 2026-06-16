const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const Product = require('../models/Product');
const User = require('../models/User');

const products = [
  // Electronics
  {
    name: 'Premium Wireless Headphones',
    description: 'Experience crystal-clear audio with our premium wireless headphones featuring active noise cancellation, 40-hour battery life, and ultra-comfortable memory foam ear cushions. Perfect for music lovers and professionals alike.',
    price: 299.99,
    discountPrice: 249.99,
    category: 'Electronics',
    brand: 'SoundMax',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&q=80'
    ],
    stock: 45,
    ratings: { average: 4.5, count: 128 },
    isFeatured: true,
    tags: ['headphones', 'wireless', 'noise-cancelling']
  },
  {
    name: 'Ultra HD Smart Watch Pro',
    description: 'Stay connected with the Ultra HD Smart Watch Pro. Features include heart rate monitoring, GPS tracking, sleep analysis, water resistance up to 50m, and a stunning AMOLED display.',
    price: 449.99,
    discountPrice: 379.99,
    category: 'Electronics',
    brand: 'TechWear',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
      'https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=600&q=80'
    ],
    stock: 30,
    ratings: { average: 4.7, count: 89 },
    isFeatured: true,
    tags: ['smartwatch', 'fitness', 'wearable']
  },
  {
    name: 'Professional DSLR Camera Kit',
    description: 'Capture stunning photos and videos with this professional-grade DSLR camera kit. Includes 24.2MP sensor, 4K video recording, dual lens kit (18-55mm & 70-300mm), camera bag, and tripod.',
    price: 1299.99,
    discountPrice: 1099.99,
    category: 'Electronics',
    brand: 'PhotoPro',
    images: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&q=80'
    ],
    stock: 15,
    ratings: { average: 4.8, count: 56 },
    isFeatured: true,
    tags: ['camera', 'dslr', 'photography']
  },
  {
    name: 'Portable Bluetooth Speaker',
    description: 'Take the party anywhere with this powerful portable Bluetooth speaker. IPX7 waterproof, 20-hour battery, 360-degree sound, and built-in power bank to charge your devices.',
    price: 89.99,
    discountPrice: 69.99,
    category: 'Electronics',
    brand: 'SoundMax',
    images: [
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80',
      'https://images.unsplash.com/photo-1589003077984-894e133dabab?w=600&q=80'
    ],
    stock: 100,
    ratings: { average: 4.3, count: 245 },
    isFeatured: false,
    tags: ['speaker', 'bluetooth', 'portable']
  },
  {
    name: 'Gaming Mechanical Keyboard',
    description: 'Dominate your games with this RGB mechanical keyboard featuring Cherry MX switches, per-key lighting, programmable macros, aircraft-grade aluminum frame, and detachable USB-C cable.',
    price: 159.99,
    discountPrice: 129.99,
    category: 'Electronics',
    brand: 'GameForce',
    images: [
      'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600&q=80',
      'https://images.unsplash.com/photo-1595225476474-87563907a212?w=600&q=80'
    ],
    stock: 60,
    ratings: { average: 4.6, count: 178 },
    isFeatured: false,
    tags: ['keyboard', 'gaming', 'mechanical']
  },

  // Fashion
  {
    name: 'Classic Leather Jacket',
    description: 'Timeless style meets premium craftsmanship. This genuine leather jacket features a sleek design with zippered pockets, quilted lining, and a perfect fit for any occasion.',
    price: 349.99,
    discountPrice: 279.99,
    category: 'Fashion',
    brand: 'UrbanStyle',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80',
      'https://images.unsplash.com/photo-1520975954732-35dd22299614?w=600&q=80'
    ],
    stock: 25,
    ratings: { average: 4.4, count: 67 },
    isFeatured: true,
    tags: ['jacket', 'leather', 'fashion']
  },
  {
    name: 'Premium Running Shoes',
    description: 'Engineered for performance with responsive cushioning, breathable mesh upper, and durable rubber outsole. These running shoes provide optimal support for your daily runs.',
    price: 189.99,
    discountPrice: 149.99,
    category: 'Fashion',
    brand: 'RunPro',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&q=80'
    ],
    stock: 80,
    ratings: { average: 4.6, count: 312 },
    isFeatured: true,
    tags: ['shoes', 'running', 'sports']
  },
  {
    name: 'Designer Sunglasses',
    description: 'Protect your eyes in style with these designer sunglasses featuring polarized lenses, UV400 protection, lightweight titanium frame, and a premium hard case.',
    price: 199.99,
    discountPrice: 159.99,
    category: 'Fashion',
    brand: 'VisionElite',
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80'
    ],
    stock: 50,
    ratings: { average: 4.2, count: 93 },
    isFeatured: false,
    tags: ['sunglasses', 'fashion', 'accessories']
  },
  {
    name: 'Luxury Chronograph Watch',
    description: 'A masterpiece of horology. This luxury chronograph watch features a Swiss movement, sapphire crystal, stainless steel case, and genuine leather strap. Water resistant to 100m.',
    price: 599.99,
    discountPrice: 499.99,
    category: 'Fashion',
    brand: 'TimeLux',
    images: [
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&q=80',
      'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=600&q=80'
    ],
    stock: 12,
    ratings: { average: 4.9, count: 42 },
    isFeatured: true,
    tags: ['watch', 'luxury', 'chronograph']
  },

  // Home & Kitchen
  {
    name: 'Smart Coffee Maker Pro',
    description: 'Brew the perfect cup every time with the Smart Coffee Maker Pro. WiFi-enabled with app control, built-in grinder, 12-cup capacity, programmable timer, and thermal carafe.',
    price: 249.99,
    discountPrice: 199.99,
    category: 'Home & Kitchen',
    brand: 'BrewMaster',
    images: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
      'https://images.unsplash.com/photo-1510972527921-ce03766a1cf1?w=600&q=80'
    ],
    stock: 35,
    ratings: { average: 4.5, count: 156 },
    isFeatured: true,
    tags: ['coffee', 'smart', 'kitchen']
  },
  {
    name: 'Minimalist Desk Lamp',
    description: 'Illuminate your workspace with this elegant minimalist desk lamp. Features adjustable LED brightness, color temperature control, wireless charging base, and a sleek aluminum design.',
    price: 79.99,
    discountPrice: 0,
    category: 'Home & Kitchen',
    brand: 'LightCraft',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=600&q=80',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600&q=80'
    ],
    stock: 70,
    ratings: { average: 4.3, count: 89 },
    isFeatured: false,
    tags: ['lamp', 'desk', 'minimalist']
  },
  {
    name: 'Ceramic Plant Pot Set',
    description: 'Bring nature indoors with this beautiful set of 3 ceramic plant pots. Handcrafted with drainage holes, bamboo saucers, and a modern matte finish in earth tones.',
    price: 49.99,
    discountPrice: 39.99,
    category: 'Home & Kitchen',
    brand: 'GreenLife',
    images: [
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&q=80',
      'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&q=80'
    ],
    stock: 90,
    ratings: { average: 4.1, count: 134 },
    isFeatured: false,
    tags: ['plants', 'ceramic', 'home-decor']
  },
  {
    name: 'Premium Knife Set',
    description: 'Professional-grade 7-piece knife set forged from high-carbon German stainless steel. Includes chef knife, bread knife, santoku, utility, paring knife, shears, and wooden block.',
    price: 179.99,
    discountPrice: 139.99,
    category: 'Home & Kitchen',
    brand: 'ChefElite',
    images: [
      'https://images.unsplash.com/photo-1593618998160-e34014e67546?w=600&q=80',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80'
    ],
    stock: 40,
    ratings: { average: 4.7, count: 201 },
    isFeatured: false,
    tags: ['knives', 'kitchen', 'cooking']
  },

  // Sports
  {
    name: 'Pro Yoga Mat Premium',
    description: 'Elevate your practice with this eco-friendly pro yoga mat. Features non-slip surface, 6mm thickness for joint support, alignment lines, and comes with a carrying strap.',
    price: 69.99,
    discountPrice: 54.99,
    category: 'Sports',
    brand: 'ZenFit',
    images: [
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&q=80',
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80'
    ],
    stock: 120,
    ratings: { average: 4.4, count: 276 },
    isFeatured: false,
    tags: ['yoga', 'fitness', 'mat']
  },
  {
    name: 'Adjustable Dumbbell Set',
    description: 'Complete your home gym with this space-saving adjustable dumbbell set. Quick-change weight from 5 to 52.5 lbs per dumbbell, includes stand and workout guide.',
    price: 399.99,
    discountPrice: 349.99,
    category: 'Sports',
    brand: 'IronForce',
    images: [
      'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80',
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80'
    ],
    stock: 20,
    ratings: { average: 4.8, count: 88 },
    isFeatured: true,
    tags: ['dumbbells', 'fitness', 'home-gym']
  },
  {
    name: 'Trail Running Backpack',
    description: 'Lightweight and durable trail running backpack with 15L capacity. Features hydration bladder compartment, breathable mesh back panel, and multiple pockets for essentials.',
    price: 89.99,
    discountPrice: 74.99,
    category: 'Sports',
    brand: 'TrailBlazer',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
      'https://images.unsplash.com/photo-1622260614927-208ad5d0a9e0?w=600&q=80'
    ],
    stock: 55,
    ratings: { average: 4.3, count: 143 },
    isFeatured: false,
    tags: ['backpack', 'running', 'outdoor']
  },

  // Books
  {
    name: 'The Art of Programming',
    description: 'Master the fundamentals of software engineering with this comprehensive guide. Covers algorithms, data structures, design patterns, and best practices with real-world examples.',
    price: 49.99,
    discountPrice: 34.99,
    category: 'Books',
    brand: 'TechBooks',
    images: [
      'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&q=80',
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&q=80'
    ],
    stock: 200,
    ratings: { average: 4.6, count: 432 },
    isFeatured: false,
    tags: ['programming', 'education', 'technology']
  },
  {
    name: 'Mindful Leadership',
    description: 'Discover how mindfulness can transform your leadership style. This bestselling book provides practical frameworks for emotional intelligence, decision-making, and team building.',
    price: 29.99,
    discountPrice: 22.99,
    category: 'Books',
    brand: 'MindPress',
    images: [
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80',
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&q=80'
    ],
    stock: 150,
    ratings: { average: 4.2, count: 189 },
    isFeatured: false,
    tags: ['leadership', 'self-help', 'business']
  },

  // Beauty
  {
    name: 'Luxury Skincare Set',
    description: 'Premium 5-piece skincare collection with cleanser, toner, serum, moisturizer, and eye cream. Made with organic ingredients including hyaluronic acid, vitamin C, and retinol.',
    price: 129.99,
    discountPrice: 99.99,
    category: 'Beauty',
    brand: 'GlowUp',
    images: [
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&q=80',
      'https://images.unsplash.com/photo-1570194065650-d99fb4b38b17?w=600&q=80'
    ],
    stock: 65,
    ratings: { average: 4.5, count: 167 },
    isFeatured: true,
    tags: ['skincare', 'beauty', 'organic']
  },
  {
    name: 'Professional Perfume Collection',
    description: 'Curated set of 4 premium fragrances for every occasion. Long-lasting formulas with notes of bergamot, jasmine, sandalwood, and vanilla. Presented in an elegant gift box.',
    price: 199.99,
    discountPrice: 159.99,
    category: 'Beauty',
    brand: 'ScentArt',
    images: [
      'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&q=80',
      'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&q=80'
    ],
    stock: 40,
    ratings: { average: 4.4, count: 95 },
    isFeatured: false,
    tags: ['perfume', 'fragrance', 'luxury']
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert products
    const createdProducts = await Product.insertMany(products);
    console.log(`✅ ${createdProducts.length} products seeded successfully!`);

    // Create admin user
    const adminExists = await User.findOne({ email: 'admin@ecommerce.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin User',
        email: 'admin@ecommerce.com',
        password: 'admin123',
        role: 'admin'
      });
      console.log('✅ Admin user created (admin@ecommerce.com / admin123)');
    }

    // Create test user
    const testUserExists = await User.findOne({ email: 'user@test.com' });
    if (!testUserExists) {
      await User.create({
        name: 'Test User',
        email: 'user@test.com',
        password: 'user123',
        phone: '555-0123',
        address: {
          street: '123 Main Street',
          city: 'New York',
          state: 'NY',
          zip: '10001',
          country: 'United States'
        }
      });
      console.log('✅ Test user created (user@test.com / user123)');
    }

    console.log('\n🎉 Database seeding completed!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error.message);
    process.exit(1);
  }
};

seedDatabase();
