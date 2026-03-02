import mongoose from 'mongoose';

const job_schema = new mongoose.Schema({
    title: { type: String, required: true },
    company: { type: String, required: true },
    location: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    logo: { type: String },
    job_type: { type: String },
    tags: [{ label: String, color: String }]
}, {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
    versionKey: false
});

export default mongoose.model('jobs', job_schema);
