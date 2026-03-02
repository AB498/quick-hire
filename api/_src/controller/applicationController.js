import application_model from '../model/ApplicationModel.js';

export const submit_application = async (req, res) => {
    try {
        const req_body = req.body;

        // Basic validation for email format and URL as requested in TASK.md
        const email_regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email_regex.test(req_body.email)) {
            return res.status(400).json({ status: "fail", message: "Invalid email format" });
        }

        try {
            new URL(req_body.resume_link);
        } catch (_) {
            return res.status(400).json({ status: "fail", message: "Resume link must be a valid URL" });
        }

        const data = await application_model.create(req_body);
        res.status(201).json({ status: "success", data });
    } catch (error) {
        res.status(500).json({ status: "fail", message: error.message });
    }
};
