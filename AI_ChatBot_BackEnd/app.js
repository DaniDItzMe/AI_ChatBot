const express = require("express");
const cors = require("cors");

const chatRouter = require("./routers/chatRouter")

const app = express();
const port = 3333;

app.use(express.json())

app.use(cors({
    origin:"http://localhost:5173"
}))

app.get("/health", (req,res)=>{
    console.log("Healthy check");
    res.json({
        message:"Healthy check passed"
    })
    
})

app.use("/api", chatRouter);

app.listen(port, ()=>{
    console.log("Server listening on port " + port);
    
})