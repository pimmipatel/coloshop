import { disp, ins, upd, edit } from '../controllers/catController.js';
import { Router } from 'express';

const router = Router();
router.get('/', disp);
router.post('/add', ins);
router.put('/upd/:id', upd);
router.patch('/edit/:id', edit);

export default router;
