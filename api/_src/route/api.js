import { Router } from 'express';
import {
    list_jobs,
    get_job_by_id,
    create_job,
    delete_job
} from '../controller/jobController.js';
import { submit_application } from '../controller/applicationController.js';
import { login, profile_details } from '../controller/userController.js';
import Authentication from '../middleware/auth.js';
import check_role from '../middleware/checkRole.js';

const router = Router();

// 🔐 Auth Routes
router.post('/login', login);
router.get('/profile', Authentication, profile_details);

// 💼 Job Routes
router.get('/jobs', list_jobs);
router.get('/jobs/:id', get_job_by_id);

// Admin-Only Routes
router.post('/jobs', Authentication, check_role('admin'), create_job);
router.delete('/jobs/:id', Authentication, check_role('admin'), delete_job);

// 📝 Application Routes
router.post('/applications', submit_application);

export default router;