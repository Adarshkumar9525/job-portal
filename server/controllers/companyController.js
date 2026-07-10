import Company from "../models/Company.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const registerCompany = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exists = await Company.findOne({ email });

    if (exists) {
      return res.json({
        success: false,
        message: "Company already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const company = await Company.create({
  name,
  email,
  password: hashedPassword,
});

const token = jwt.sign(
  { id: company._id },
  process.env.JWT_SECRET
);

res.json({
  success: true,
  token,
  company,
});
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

export const loginCompany = async (req, res) => {
  try {
    const { email, password } = req.body;

    const company = await Company.findOne({ email });

    if (!company) {
      return res.json({
        success: false,
        message: "Company not found",
      });
    }

    const isMatch = await bcrypt.compare(password, company.password);

    if (!isMatch) {
      return res.json({
        success: false,
        message: "Invalid Credentials",
      });
    }

    const token = jwt.sign(
      { id: company._id },
      process.env.JWT_SECRET
    );

    res.json({
      success: true,
      token,
      company,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};