const jwt = require("jsonwebtoken");

function verifyTokenMiddleware(req,res, next){
    
    const token = req.cookies.token;
    // console.log("MIDDLEWARE " + token);
    

    if(token){
        jwt.verify(token, process.env.TOKEN_SECRET,(err, user) => {
            // console.log("HERE");
            
            if(err){
                return res.status(401).json({
                    error:true,
                    message:"Invalid token, sign up or sign in again."
                })
            }

            req.user = user;

            next();
        })
    }else{
        // console.log("HERE ");
        
        return res.status(401).json({
            error:true,
            message:"No token found, sign up or sign in again."
        })

    }

}


module.exports = {verifyTokenMiddleware};