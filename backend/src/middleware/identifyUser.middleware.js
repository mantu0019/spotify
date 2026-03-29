import jwt from "jsonwebtoken";

export async function identifyUser(req, res, next) {
  const token = req.cookies.jwtToken;

  if (!token) {
    return res.status(401).json({
      success: false,
      error: {
        code: "INVALID TOKEN",
        message: "no token provided",
      },
    });
  }

  try {
    const decode = jwt.verify(token, process.env.JWT_SECRET);

  
    req.user = decode;
    next();
      
  } catch (err) {
    res.status(401).json({
      success: false,
      error: {
        code: "ERROR",
        message: "unautharized",
      },
    });
  }
}


export async function authArtist(req,res,next){
   const token = req.cookies.jwtToken;

  if (!token) {
    return res.status(401).json({
      success: false,
      error: {
        code: "INVALID TOKEN",
        message: "no token provided",
      },
    });
  }

  try {
    const decode = jwt.verify(token, process.env.JWT_SECRET);


   if(decode.role!=="user"){

    return res.status(401).json({
      message:"you can't access all song because of you'r a artist"
    })


   }

   
    req.user = decode;
    next();
      
  } catch (err) {
    res.status(401).json({
      success: false,
      error: {
        code: "ERROR",
        message: "unautharized",
      },
    });
  }
}







 