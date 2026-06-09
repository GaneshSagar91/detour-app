import mongoose from 'mongoose';

export async function connectToDatabase() {
  try {
    console.log('[MONGO] Connecting to mongodb...');
    const con = await mongoose.connect(process.env.MONGO_URI);
    console.log('[MONGO] Successfully connected to mongodb');
  } catch (error) {
    console.log('[MONGO] Error connecting mongodb');
  }
}
