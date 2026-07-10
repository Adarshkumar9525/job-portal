import User from "../models/User.js";

export const syncUser = async (req, res) => {
  try {
    const { clerkId, name, email, image } = req.body;

    if (!clerkId || !email) {
      return res.status(400).json({
        success: false,
        message: "Missing Required Fields",
      });
    }

    let user = await User.findOne({ clerkId });

    if (!user) {
      user = await User.create({
        clerkId,
        name,
        email,
        image,
        resume: "",
        location: "",
      });

      console.log("✅ New User Created");
    } else {
      user.name = name;
      user.email = email;
      user.image = image;

      await user.save();

      console.log("✅ User Updated");
    }

    res.status(200).json({
      success: true,
      user,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};