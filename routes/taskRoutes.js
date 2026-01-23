import express from 'express';
import {
    createTask,
    getAllTasks,
    getTask,
    updateTask,
    deleteTask,
    uploadAttachment
} from '../controller/taskController.js';
import { protect, restrictTo } from '../middleware/auth.js';
import { upload } from '../util/upload.js';

const router = express.Router();

router.use(protect);

router.route('/')
    .post(restrictTo('Admin', 'Manager'), createTask)
    .get(getAllTasks);

router.route('/:id')
    .get(getTask)
    .patch(updateTask)
    .delete(restrictTo('Admin'), deleteTask);

router.post('/:id/attachments', upload.single('file'), uploadAttachment);

export default router;
