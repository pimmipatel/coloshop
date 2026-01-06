import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

import * as prController from '../controllers/prController.js';
import { protect } from '../middleware/authMiddleware.js';

const { ins, upd, edit, disp, del } = prController;

const router = express.Router();


const uploadDir = path.join(process.cwd(), 'public', 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}


const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, uploadDir);
  },
  filename(req, file, cb) {
    const ext = path.extname(file.originalname);
    const uniqueName = `${file.fieldname}-${Date.now()}${ext}`;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });


router.get('/', disp);


router.post('/add', protect, upload.single('image'), ins);

router.put('/upd/:id', protect, upload.single('image'), upd);

router.patch('/edit/:id', protect, upload.single('image'), edit);

router.delete('/del/:id', protect, del);

export default router;
