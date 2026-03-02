import job_model from '../model/JobModel.js';

export const list_jobs = async (req, res) => {
    try {
        const { search, category, location } = req.query;
        let query = {}; // Changed from query_filter to query

        if (search) {
            query.title = { $regex: search, $options: 'i' };
        }
        if (category && category !== 'All') { // Added condition for 'All'
            query.category = category;
        }
        if (location) {
            query.location = { $regex: location.trim(), $options: 'i' }; // Enabled regex matching for location
        }

        const data = await job_model.find(query).sort({ created_at: -1 }); // Using 'query'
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
        const { title, company, location, category, description } = req.body;
        if (!title || !company || !location || !category || !description) {
            return res.status(400).json({ status: "fail", message: "All required fields must be provided" });
        }
        const data = await job_model.create(req.body);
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

export const get_job_suggestions = async (req, res) => {
    try {
        const { search } = req.query;

        let query = {};
        if (search && search.trim().length > 0) {
            query.title = { $regex: search.trim(), $options: 'i' };
        }

        const suggestions = await job_model.find(query)
            .select('title company logo')
            .sort({ created_at: -1 }) // Show latest if empty
            .limit(5);

        res.status(200).json({ status: "success", data: suggestions });
    } catch (error) {
        res.status(500).json({ status: "fail", message: error.message });
    }
}

export const get_unique_locations = async (req, res) => {
    try {
        const locations = await job_model.distinct("location");
        res.status(200).json({ status: "success", data: locations });
    } catch (error) {
        res.status(500).json({ status: "fail", message: error.message });
    }
}

export const get_job_categories = async (req, res) => {
    try {
        const categories = await job_model.aggregate([
            {
                $group: {
                    _id: "$category",
                    count: { $sum: 1 }
                }
            },
            {
                $project: {
                    name: "$_id",
                    count: 1,
                    _id: 0
                }
            },
            {
                $sort: { count: -1 }
            }
        ]);
        res.status(200).json({ status: "success", data: categories });
    } catch (error) {
        res.status(500).json({ status: "fail", message: error.message });
    }
}
