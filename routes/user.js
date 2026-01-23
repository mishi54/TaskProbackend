import express from 'express';
import {
    getMyProfile,
    updateProfile,
    getAllUsers,
    updateUserRole,
    deleteUser
} from '../controller/userController.js';
import { protect, restrictTo } from '../middleware/auth.js';
import { upload } from '../util/upload.js';

const router = express.Router();

router.use(protect);

router.get('/me', getMyProfile);
router.patch('/update-profile', upload.single('profilePic'), updateProfile);

// Allow Admins and Managers to see the list of users
router.get('/', restrictTo('Admin', 'Manager'), getAllUsers);

// Only Admins can update roles or delete users
router.route('/:id')
    .patch(restrictTo('Admin'), updateUserRole)
    .delete(restrictTo('Admin'), deleteUser);

export default router;
