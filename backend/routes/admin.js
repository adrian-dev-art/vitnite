import express from 'express';
import {
    getAnalytics,
    getUserGrowth,
    getUsers,
    getUserDetails,
    updateUser,
    getDatabaseStats,
    getCollectionDocuments,
    createDocument,
    updateDocument,
    deleteDocument,
    getApiLogs,
    getDocumentRelations
} from '../controllers/adminController.js';
import adminAuth from '../middleware/adminAuth.js';

const router = express.Router();

// Apply admin authentication to all routes
router.use(adminAuth);

// Analytics Routes
router.get('/stats/overview', getAnalytics);
router.get('/stats/growth', getUserGrowth);

// Database Routes
router.get('/database/collections', getDatabaseStats);
router.get('/database/:collection', getCollectionDocuments);
router.post('/database/:collection', createDocument);
router.put('/database/:collection/:id', updateDocument);
router.delete('/database/:collection/:id', deleteDocument);

// User Management Routes
router.get('/users', getUsers);
router.get('/users/:id', getUserDetails);
router.patch('/users/:id', updateUser);

// System Routes
router.get('/logs', getApiLogs);

// Document Relations Route (for mind map)
router.get('/relations/:collection/:id', getDocumentRelations);

export default router;
