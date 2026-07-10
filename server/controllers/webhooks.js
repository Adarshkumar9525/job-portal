// import {Webhook } from "svix";
// import User from "../models/User.js";



// export const clerkWebhook = async (req, res) => {
//     try{
//         console.log("Webhook triggered");
//        const whook = new Webhook (process.env.CLERK_WEBHOOK_SECRET);

//        await whook.verify(JSON.stringify(req.body),{
//         "svix-id":req.headers["svix-id"],
//         "svix-timestamp" : req.headers["svix-timestamp"],
//         "svix-signature" : req.headers["svix-signature"]
//        })

//        const {data ,type} = req.body;
//        switch(type){
//         case 'user.created':{
//             const userData ={
//                 _id : data.id,
//                 name : data.first_name + " " + data.last_name,
//                 email : data.email_addresses[0].email_address,
//                 image : data.image_url,
//                 resume : ''
//             }
//             await User.create(userData);
//             res.json({})
//             break;
            
//         }
//         case 'user.updated':{
//              const userData ={
              
//                 name : data.first_name + " " + data.last_name,
//                 email : data.email_addresses[0].email_address,
//                 image : data.image_url,
               
//             }
//             await User.findByIdAndUpdate(data.id,userData);
//             res.json({})
//             break;

//         }
//         case 'user.deleted':{
//             await User.findByIdAndDelete(data.id);
//             res.json({})
//             break;

//         }
//         default:
            
//         break
        
//        }
//     }
//     catch (error)  {
//     console.log(error.message);
//     res.json({sucess:false,message:"something went wrong"})
//     }
// // }
// import { Webhook } from "svix";
// import User from "../models/User.js";

// export const clerkWebhook = async (req, res) => {
//   try {
//     console.log("========== CLERK WEBHOOK ==========");
//     console.log("Headers:", {
//       "svix-id": req.headers["svix-id"],
//       "svix-timestamp": req.headers["svix-timestamp"],
//       "svix-signature": req.headers["svix-signature"],
//     });

//     const webhook = new Webhook(process.env.CLERK_WEBHOOK_SECRET);

//     const payload = JSON.stringify(req.body);

//     await webhook.verify(payload, {
//       "svix-id": req.headers["svix-id"],
//       "svix-timestamp": req.headers["svix-timestamp"],
//       "svix-signature": req.headers["svix-signature"],
//     });

//     console.log("✅ Signature Verified");

//     const { data, type } = req.body;

//     console.log("Event Type:", type);
//     console.log("Clerk User ID:", data.id);

//     switch (type) {
//       case "user.created": {
//         const existingUser = await User.findOne({
//           clerkId: data.id,
//         });

//         if (existingUser) {
//           console.log("⚠️ User already exists");
//           return res.status(200).json({
//             success: true,
//             message: "User already exists",
//           });
//         }

//         const userData = {
//           clerkId: data.id,
//           name: `${data.first_name || ""} ${data.last_name || ""}`.trim(),
//           email: data.email_addresses?.[0]?.email_address || "",
//           image: data.image_url || "",
//           resume: "",
//           location: "",
//         };

//         console.log("Creating User:", userData);

//         const user = await User.create(userData);

//         console.log("✅ User Saved:", user);

//         break;
//       }

//       case "user.updated": {
//         const userData = {
//           name: `${data.first_name || ""} ${data.last_name || ""}`.trim(),
//           email: data.email_addresses?.[0]?.email_address || "",
//           image: data.image_url || "",
//         };

//         const updatedUser = await User.findOneAndUpdate(
//           { clerkId: data.id },
//           userData,
//           { new: true }
//         );

//         console.log("✅ User Updated:", updatedUser);

//         break;
//       }

//       case "user.deleted": {
//         await User.findOneAndDelete({
//           clerkId: data.id,
//         });

//         console.log("🗑️ User Deleted");

//         break;
//       }

//       default:
//         console.log("Ignored Event:", type);
//         break;
//     }

//     return res.status(200).json({
//       success: true,
//     });
//   } catch (error) {
//     console.error("❌ Webhook Error");
//     console.error(error);

//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
import { Webhook } from "svix";
import User from "../models/User.js";

export const clerkWebhook = async (req, res) => {
  try {
    console.log("🔥 WEBHOOK HIT");
    console.log("========== CLERK WEBHOOK ==========");

    const svixId = req.headers["svix-id"];
    const svixTimestamp = req.headers["svix-timestamp"];
    const svixSignature = req.headers["svix-signature"];

    if (!svixId || !svixTimestamp || !svixSignature) {
      console.log("❌ Missing Svix Headers");

      return res.status(400).json({
        success: false,
        message: "Missing Svix Headers",
      });
    }

    // Verify Clerk Webhook
    const wh = new Webhook(process.env.CLERK_WEBHOOK_SECRET);

    const payload = req.body.toString("utf8");

    wh.verify(payload, {
      "svix-id": svixId,
      "svix-timestamp": svixTimestamp,
      "svix-signature": svixSignature,
    });

    console.log("✅ Signature Verified");

    const { data, type } = JSON.parse(payload);

    console.log("Event:", type);
    console.log("Clerk ID:", data.id);

    switch (type) {

      // ================= USER CREATED =================
      case "user.created": {

        const email =
          data.email_addresses?.[0]?.email_address || "";

        if (!email) {
          console.log("❌ Email Not Found");

          return res.status(400).json({
            success: false,
            message: "Email Not Found",
          });
        }

        const existingUser = await User.findOne({
          clerkId: data.id,
        });

        if (existingUser) {
          console.log("⚠️ User Already Exists");

          return res.status(200).json({
            success: true,
            message: "User Already Exists",
          });
        }

        const newUser = await User.create({
          clerkId: data.id,
          name: `${data.first_name || ""} ${data.last_name || ""}`.trim(),
          email,
          image: data.image_url || "",
          resume: "",
          location: "",
        });

        console.log("✅ User Created Successfully");
        console.log(newUser);

        break;
      }

      // ================= USER UPDATED =================
      case "user.updated": {

        const email =
          data.email_addresses?.[0]?.email_address || "";

        await User.findOneAndUpdate(
          {
            clerkId: data.id,
          },
          {
            name: `${data.first_name || ""} ${data.last_name || ""}`.trim(),
            email,
            image: data.image_url || "",
          },
          {
            new: true,
          }
        );

        console.log("✅ User Updated");

        break;
      }

      // ================= USER DELETED =================
      case "user.deleted": {

        await User.findOneAndDelete({
          clerkId: data.id,
        });

        console.log("🗑️ User Deleted");

        break;
      }

      default:
        console.log("Ignored Event:", type);
    }

    return res.status(200).json({
      success: true,
      message: "Webhook Processed Successfully",
    });

  } catch (error) {

    console.error("========== WEBHOOK ERROR ==========");
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};