import dotenv from 'dotenv';

dotenv.config();

const adminAuth = (req, res, next) => {
    const adminSecret = req.headers['x-admin-secret'];

    console.log('Admin Auth Check:');
    console.log('Received:', adminSecret);
    console.log('Expected:', process.env.ADMIN_SECRET);

    if (!adminSecret || adminSecret !== process.env.ADMIN_SECRET) {
        return res.status(403).json({ message: 'Access denied. Invalid admin credentials.' });
    }

    next();
};

export default adminAuth;
