const express = require("express");

const router = express.Router();
const {verifyTokenMiddleware} = require("../middlewares/verifyToken");
const {Chat, getPreviousChats, getChat} = require("../controllers/chatController")

router.post("/chat", verifyTokenMiddleware, Chat);
router.get("/previousChats", verifyTokenMiddleware, getPreviousChats);
router.get("/chat/:chatId", verifyTokenMiddleware, getChat);

module.exports = router;