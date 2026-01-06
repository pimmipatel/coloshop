import catModel from '../models/catModel.js';

export const disp = async (req, res) => {
  const data = await catModel.find();
  res.json({ msg: 'Category fetched', data });
};

export const ins = async (req, res) => {
  try {
    await catModel.create(req.body);
    res.json({ msg: 'Category inserted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const edit = async (req, res) => {
  const data = await catModel.findById(req.params.id);
  res.json({ msg: 'Category found', data });
};

export const upd = async (req, res) => {
  await catModel.findByIdAndUpdate(req.params.id, req.body);
  res.json({ msg: 'Category updated' });
};
