import mongoose from 'mongoose';

const voucherSchema = new mongoose.Schema({
    code: { type: String, required: true, unique: true },
    partner: { type: mongoose.Schema.Types.ObjectId, ref: 'Partner' },
    discount: { type: String, required: true },
    validUntil: { type: Date },
    isRedeemed: { type: Boolean, default: false },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now }
});

const Voucher = mongoose.model('Voucher', voucherSchema);

export default Voucher;
