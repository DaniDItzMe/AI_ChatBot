const express = require("express");
const router = express.Router();
const {SignUp, SignIn, SignOut} = require("../controllers/authController");

router.post("/signUp", SignUp);
router.post("/signIn", SignIn);
router.post("/signOut", SignOut);

module.exports = router;
