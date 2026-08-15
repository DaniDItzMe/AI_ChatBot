const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");

dotenv.config();

const {verifyTokenMiddleware} = require("./middlewares/verifyToken")

const chatRouter = require("./routers/chatRouter");
const authRouter = require("./routers/authRouter")

const app = express();
const port = process.env.PORT || 3333;

app.use(express.json())

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

app.use(cookieParser());

app.get("/health", (req,res)=>{
    console.log("Healthy check");
    res.json({
        message:"Healthy check passed"
    })
    
})

app.get("/checkToken",verifyTokenMiddleware, (req,res)=>{

    if(req.user){
        res.status(200).json({
            error: false,
            message: "Token verified"
        })
    }else{
        res.status(403).json({
            error: true,
            message: "Unauthorized"
        })
    }

})

app.use("/api", chatRouter);
app.use("/auth", authRouter);

app.listen(port, ()=>{
    console.log("Server listening on port " + port);
    
})