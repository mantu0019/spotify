import express from "express"
import cookieParser from "cookie-parser"
import userRouter from "./routes/user.routes.js"
import musicRouter from "./routes/music.routes.js" 

const app  = express()




// middleware 

app.use(express.json())
app.use(cookieParser())



// prefix
app.use("/api/auth",userRouter)
app.use("/api/music",musicRouter)
 



















export default app