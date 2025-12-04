import mongoose from 'mongoose';

const apiLogSchema = new mongoose.Schema({
    endpoint: {
        type: String,
        required: true
    },
    method: {
        type: String,
        required: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    tokens: {
        type: Number,
        default: 0
    },
    duration: {
        type: Number, // in milliseconds
        required: true
    },
    status: {
        type: Number,
        required: true
    },
    metadata: {
        type: mongoose.Schema.Types.Mixed // For storing extra info like error messages or prompt details
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});

// Index for faster queries on analytics
apiLogSchema.index({ timestamp: -1 });
apiLogSchema.index({ endpoint: 1 });

const ApiLog = mongoose.model('ApiLog', apiLogSchema);

export default ApiLog;
