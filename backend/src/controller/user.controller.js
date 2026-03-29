import userModel from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export async function registerController(req, res) {
  const { username, email, password, role } = req.body;

  const isUserExists = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isUserExists) {
    return res.status(409).json({
      message: "User already exists",
      success: false,
      error: "some error from email existing",
    });
  }

  const passwordConvert = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    username,
    password: passwordConvert,
    email,
    role,
  });

  const token = jwt.sign(
    {
      id: user._id,
      email: user.email,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: "30d" },
  );

  res.cookie("jwtToken", token);

  res.status(201).json({
    message: "user register successfully",
    success: true,
    user,
  });
}

export async function loginController(req, res) {
  const { username, email, password } = req.body;

  const user = await userModel.findOne({
    $or: [{ username }, { email }],
  }).select("+password");

  if (!user) {
    return res.status(400).json({
      message: "user Not found",
      success: false,
      error: "some error from login",
    });
  }

  const passwordCheck = await bcrypt.compare(password, user.password);

  if (!passwordCheck) {
    return res.status(400).json({
       
      success: false,
      error:{
        code:"PASSWORD INVALID",
        message:"password invalid"
      }


     });
  }

  const token = jwt.sign(
    {
      id: user._id,
      email: user.email,
      role:user.role
    },
    process.env.JWT_SECRET,
    { expiresIn: "30d" },
  );


res.cookie("jwtToken",token);
 user.password = undefined 
res.status(201).json({
    message:"user login successfully",
    success:true,
    user
})




}

 
export async function logOutController(req,res){

  res.clearCookie('jwtToken');

  res.status(200).json({
    message:'logout successfully'
  })
}
