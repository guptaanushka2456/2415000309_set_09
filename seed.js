const mongoose = require('mongoose');
const Furniture = require('./models/Furniture');

const dummyData = [
  { furnitureName: 'Modern Sofa', price: 500, image: 'https://placehold.co/400x300?text=Modern+Sofa' },
  { furnitureName: 'Wooden Table', price: 220, image: 'https://placehold.co/400x300?text=Wooden+Table' },
  { furnitureName: 'Office Chair', price: 150, image: 'https://placehold.co/400x300?text=Office+Chair' },
  { furnitureName: 'Coffee Table', price: 180, image: 'https://placehold.co/400x300?text=Coffee+Table' },
  { furnitureName: 'Bookshelf', price: 300, image: 'https://placehold.co/400x300?text=Bookshelf' },
  { furnitureName: 'Dining Set', price: 850, image: 'https://placehold.co/400x300?text=Dining+Set' },
  { furnitureName: 'Bed Frame', price: 600, image: 'https://placehold.co/400x300?text=Bed+Frame' },
  { furnitureName: 'Wardrobe', price: 700, image: 'https://placehold.co/400x300?text=Wardrobe' },
  { furnitureName: 'TV Stand', price: 250, image: 'https://placehold.co/400x300?text=TV+Stand' },
  { furnitureName: 'Recliner Chair', price: 450, image: 'https://placehold.co/400x300?text=Recliner+Chair' }
];

async function seedDB() {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/furnitureDB');
    console.log('MongoDB connected');

    await Furniture.deleteMany({});
    console.log('Old data cleared');

    await Furniture.insertMany(dummyData);
    console.log('Dummy data inserted successfully');
  } catch (err) {
    console.error('Seed failed:', err);
  } finally {
    await mongoose.connection.close();
    console.log('Connection closed');
  }
}

seedDB();