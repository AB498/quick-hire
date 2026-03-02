import { Router } from 'express';
import {
    list_jobs,
    get_job_by_id,
    create_job,
    delete_job,
    get_job_suggestions,
    get_unique_locations,
    get_job_categories
} from '../controller/jobController.js';
import { submit_application, list_applications } from '../controller/applicationController.js';
import { login, profile_details } from '../controller/userController.js';
import auth from '../middleware/auth.js';
import role from '../middleware/role.js';

const router = Router();

// 🔐 Auth Routes
router.post('/login', login);
router.get('/profile', auth, profile_details);

// 💼 Job Routes
router.get('/jobs', list_jobs);
router.get('/jobs/suggestions', get_job_suggestions);
router.get('/jobs/locations', get_unique_locations);
router.get('/jobs/categories', get_job_categories);
router.get('/jobs/:id', get_job_by_id);

// Admin-Only Routes
router.post('/jobs', auth, role('admin'), create_job);
router.delete('/jobs/:id', auth, role('admin'), delete_job);

// 📝 Application Routes
router.post('/applications', submit_application);
router.get('/applications', auth, role('admin'), list_applications);

export default router;