import job_model from '../model/JobModel.js';

export const list_jobs = async (req, res) => {
    try {
        const { search, category, location } = req.query;
        let query_filter = {};

        if (search) {
            query_filter.title = { $regex: search, $options: 'i' };
        }
        if (category) {
            query_filter.category = category;
        }
        if (location) {
            query_filter.location = location;
        }

        const data = await job_model.find(query_filter).sort({ created_at: -1 });
        res.status(200).json({ status: "success", data });
    } catch (error) {
        res.status(500).json({ status: "fail", message: error.message });
    }
};

export const get_job_by_id = async (req, res) => {
    try {
        const { id } = req.params;
        const data = await job_model.findById(id);
        if (!data) {
            return res.status(404).json({ status: "fail", message: "Job not found" });
        }
        res.status(200).json({ status: "success", data });
    } catch (error) {
        res.status(500).json({ status: "fail", message: error.message });
    }
};

export const create_job = async (req, res) => {
    try {
        const req_body = req.body;
        const data = await job_model.create(req_body);
        res.status(201).json({ status: "success", data });
    } catch (error) {
        res.status(500).json({ status: "fail", message: error.message });
    }
};

export const delete_job = async (req, res) => {
    try {
        const { id } = req.params;
        const data = await job_model.findByIdAndDelete(id);
        if (!data) {
            return res.status(404).json({ status: "fail", message: "Job not found" });
        }
        res.status(200).json({ status: "success", message: "Job deleted successfully" });
    } catch (error) {
        res.status(500).json({ status: "fail", message: error.message });
    }
};
