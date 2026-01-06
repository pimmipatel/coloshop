import mongoose from 'mongoose';

const catSchema = new mongoose.Schema({
  cname: { type: String, required: true },
});

export default mongoose.model('category', catSchema);
