import application_model from '../model/ApplicationModel.js';

export const submit_application = async (req, res) => {
    try {
        const { job_id, name, email, resume_link, cover_note } = req.body;

        // Required fields
        if (!job_id || !name || !email || !resume_link || !cover_note) {
            return res.status(400).json({ status: "fail", message: "All fields are required" });
        }

        // Strict Email validation
        const email_regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!email_regex.test(email)) {
            return res.status(400).json({ status: "fail", message: "Please provide a valid email address" });
        }

        // Strict URL validation for resume link
        try {
            const url = new URL(resume_link);
            if (url.protocol !== 'http:' && url.protocol !== 'https:') {
                throw new Error();
            }
        } catch (_) {
            return res.status(400).json({ status: "fail", message: "Resume link must be a valid HTTP/HTTPS URL" });
        }

        const data = await application_model.create({ job_id, name, email, resume_link, cover_note });
        res.status(201).json({ status: "success", data });
    } catch (error) {
        res.status(500).json({ status: "fail", message: error.message });
    }
};

export const list_applications = async (req, res) => {
    try {
        const data = await application_model.find().populate('job_id');
        res.status(200).json({ status: "success", data });
    } catch (error) {
        res.status(500).json({ status: "fail", message: error.message });
    }
};
