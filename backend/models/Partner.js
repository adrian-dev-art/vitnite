import mongoose from 'mongoose';

const partnerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    type: { type: String, enum: ['gym', 'food', 'coffee'], required: true },
    address: { type: String, required: true },
    location: {
        type: { type: String, default: 'Point' },
        coordinates: { type: [Number], required: true } // [longitude, latitude]
    },
    reward: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

partnerSchema.index({ location: '2dsphere' });

export default mongoose.model('Partner', partnerSchema);
