const express = require("express");

const router = express.Router();

const {Chat} = require("../controllers/chatController")
router.post("/chat", Chat);

module.exports = router;