import mongoose, { Schema } from 'mongoose';

const prSchema = new Schema({
  catid: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'category',
  },
  prname: String,
  image: String,
  prprice: Number,
  discount: String,
});

const PrModel = mongoose.model('product', prSchema);
export default PrModel;
