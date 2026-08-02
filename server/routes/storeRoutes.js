import express from 'express';
import { createStore, getStores, getStoreById, updateStore, deleteStore } from '../controllers/storeController.js';
import { protect } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.post('/', protect, upload.single('image'), createStore);
router.get('/', getStores);
router.get('/:id', getStoreById);
router.put('/:id', protect, upload.single('image'), updateStore);
router.delete('/:id', protect, deleteStore);

export default router;
