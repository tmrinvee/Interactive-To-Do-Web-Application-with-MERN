import mongoose from 'mongoose';

const connectMongo = async (uri) => {
  if (!uri) {
    throw new Error('Missing MongoDB connection string. Set MONGODB_URI in the environment.');
  }

  mongoose.set('strictQuery', true);

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000
    });
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    throw error;
  }
};

export default connectMongo;
