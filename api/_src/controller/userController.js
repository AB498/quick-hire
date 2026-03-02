import jwt from 'jsonwebtoken';
import user_model from '../model/UserModel.js';

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await user_model.findOne({ email, password });

    if (!user) {
      return res.status(401).json({ status: "fail", message: "Invalid email or password" });
    }

    const token_payload = {
      data: user.email,
      user_id: user._id,
      role: user.role
    };

    const token = jwt.sign(token_payload, process.env.JWT_SECRET, { expiresIn: '24h' });

    res.status(200).json({ status: "success", message: "Login successful", token, data: user });
  } catch (error) {
    res.status(500).json({ status: "fail", message: error.message });
  }
};

export const profile_details = async (req, res) => {
  try {
    const user_id = req.headers['user_id'];
    const user = await user_model.findById(user_id);
    if (!user) {
      return res.status(404).json({ status: "fail", message: "User not found" });
    }
    res.status(200).json({ status: "success", data: user });
  } catch (error) {
    res.status(500).json({ status: "fail", message: error.message });
  }
};
