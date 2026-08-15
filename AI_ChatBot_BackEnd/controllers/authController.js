const db = require("../db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

async function SignUp(req,res){

    const {name, surname, username, email, password, age} = req.body;

    try{

        const [duplicates] = await db.query("SELECT * FROM users WHERE username = ? OR email = ?", [username, email]);
        if(duplicates.length > 0 ){
            res.json({
                error: true,
                message: "Username or email already used by another user"
            })
            return;
        }
        const cryptedPassword = await bcrypt.hash(password, 8);
        const [response] = await db.query("INSERT INTO users (name, surname, username, email, password, age) VALUES (?,?,?,?,?,?)", [name, surname, username, email,cryptedPassword,age]);
        console.log(duplicates);
        console.log(response);
        
        const token = jwt.sign({
            id: response.insertId,
            name:name,
            surname: surname,
            username: username,
            email: email,
            age: age
        }, process.env.TOKEN_SECRET, {
            expiresIn: "1h"
        });

        res.cookie("token", token, {
            httpOnly:true,
            maxAge: 24 * 60 * 60 * 1000 
        });

        res.json({
            error:false,
            message: "User added successfully!"
        });
    }
    catch(err){
        console.log(err.message);
        res.json({
            error: true,
            message: "Can't add the user, try again later"
        })
        
    }


}

async function SignIn(req,res){

    const{email, password} = req.body;

    let sql = "SELECT * from users WHERE Email = ?";
    const [user] = await db.query(sql, [email]);
    console.log(user);
    
    if(user[0]){

        if(await bcrypt.compare(password, user[0].Password)){
            const userInfo = user[0];
            const token = jwt.sign({
                id: userInfo.Id,
                name: userInfo.Name,
                surname: userInfo.Surname,
                username: userInfo.Username,
                email: email,
                age: userInfo.Age
            }, process.env.TOKEN_SECRET,{
                expiresIn: "1h"
            })

            res.cookie("token", token,{
                maxAge: 24 * 60 * 60 * 1000 
            });

            res.status(200).json({
                error:false,
                message:"signed in successfully"
            })

        }else{

            res.status(403).json({
            error:true,
            message:"Incorrect email or password"
        })

        }

    }else{

        res.status(403).json({
            error:true,
            message:"Incorrect email or password"
        })
    }


}

function SignOut(req,res){


    const token = req.cookies.token;

    if(token){

        res.clearCookie("token");

    }

    res.status(200).json({
        error:false,
        message:"Signed Out Successfully"
    })

    

}

module.exports = {SignUp, SignIn, SignOut}