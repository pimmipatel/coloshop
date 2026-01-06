import prModel from '../models/prModel.js';

export const disp = async (req, res) => {
  const data = await prModel.find().populate('catid', 'cname');
  res.json({ msg: 'Products fetched', data });
};

export const ins = async (req, res) => {
  try {
    const newData = {
      ...req.body,
      image: req.file ? req.file.filename : null,
    };
    const result = await prModel.create(newData);
    res.json({ msg: 'Product inserted', data: result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const edit = async (req, res) => {
  const data = await prModel.findById(req.params.id);
  res.json({ msg: 'Product found', data });
};

export const upd = async (req, res) => {
  try {
    const updatedData = {
      ...req.body,
    };

    if (req.file) {
      updatedData.image = req.file.filename;
    }
    await prModel.findByIdAndUpdate(req.params.id, updatedData);
    res.json({ msg: 'Product updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
export const del = async (req, res) => {
  await prModel.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Product deleted' });
};
