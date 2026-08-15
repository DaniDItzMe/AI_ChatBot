const { format } = require("../db");
const db = require("../db");
const axios = require("axios");

async function Chat(req,res){
    const {userMessage, chatId} = req.body;
    console.log(chatId);
    
    const user = req.user;
    let isAborted = false;

    res.on('close', () => {
        // Se la richiesta è stata cancellata tramite l'AbortController del client

        // console.log(req.signal);
        

        if (req.rawRequest?.signal.aborted) {
            console.log("❌ Il client ha ANNULLATO intenzionalmente la richiesta.");
            isAborted = true;
        } 
        // Se la connessione si chiude ma non abbiamo ancora inviato la risposta
        else if (!res.writableEnded) {
            console.log("⚠️ Connessione interrotta prematuramente dal client (es. Tab chiusa).");
            isAborted = true;
        } 
        // Se tutto è andato bene
        else {
            console.log("ℹ️ Connessione chiusa normalmente dopo la risposta.");
        }
    });

    // console.log(user);
    
    // console.log(userMessage);
    
    // console.log("Chatting");

    if(!chatId){
        
        
        
        
        const aiResponse = await AiResponse(userMessage);
        console.log(aiResponse);

        const aiChatTitle = await AiChatTitle(userMessage);
        console.log(aiChatTitle);
        if(isAborted){
            console.log("Richiesta annullata prima del salvataggio chat in db");
            return;
            
        }
        let sql = "INSERT INTO chats (ChatName, UserId) VALUES (?, ?)";
        const [insertChat] = await db.query(sql, [aiChatTitle,user.id])
        console.log(insertChat);
        sql = "INSERT INTO messages (Type, Content, ChatId) VALUES ('user', ?, ?),('ai', ?, ?)";
        const [insertMessages] = await db.query(sql, [userMessage, insertChat.insertId, aiResponse, insertChat.insertId]);
        console.log(insertMessages);
        res.json({
            // message:"Chatting",
            aiResponse: aiResponse,
            chatId: insertChat.insertId,
            chatName: aiChatTitle
        })
    }else{

        let messages = await axios.get(`http://localhost:3333/api/chat/${chatId}`, {
            headers: {
                Cookie: req.headers.cookie
            }
        });
        // console.trace(messages.data);

        const aiResponse = await AiResponse(userMessage, messages.data.messages);
        console.log(aiResponse);



        if(isAborted){
            console.log("Richiesta annullata prima del salvataggio chat in db");
            return;
            
        }

        let sql = "INSERT INTO messages (Type, Content, ChatId) VALUES ('user', ?, ?),('ai', ?, ?)";
        const [insertMessages] = await db.query(sql, [userMessage, chatId, aiResponse, chatId]);
        console.log(insertMessages);
        res.json({
            // message:"Chatting",
            aiResponse: aiResponse,
        })

    }
    

}

async function AiResponse(message, previousMessages = null){

    if(previousMessages){
        previousMessages = previousMessages.map(message => {
            return {
                role: message.type == "ai" ? "assistant" : "user",
                content: message.message
            }
        })
    }

    console.trace(previousMessages);
    

    const response = await fetch("http://localhost:11434/api/chat", {
        method:"POST",
        body:JSON.stringify({
            model:"gemma4:31b",
            messages: previousMessages ? [
                ...previousMessages,
                {

                    role:"user",
                    content:message
                }
            ]
            :
            [
                {

                    role:"user",
                    content:message
                }
            ],
            stream: false
        })
    })

    const data = await response.json();
    // console.log(data);
    
    return data.message.content
}

async function AiChatTitle(firstMessage){

    console.log("GENERATING CHAT TITLE");
    

    const response = await fetch("http://localhost:11434/api/generate", {
        method:"POST",
        body:JSON.stringify({
            model:"gemma4:31b",
            format:{
                type:"object",
                properties: {
                    chatTitle: {
                        type:"string"
                    }
                },
                required:["chatTitle"]
            },
            system: `Sei un assistente che riassume il testo fornito.

Regole:
- Riassumi in massimo 30 caratteri, spazi inclusi.
- Mantieni il significato principale.
- Rispondi esclusivamente con un JSON valido.
- Il JSON deve essere ESATTAMENTE nel formato:
{"chatTitle":"riassunto"}
- Non aggiungere spiegazioni.
- Non aggiungere markdown.
- Non aggiungere testo prima o dopo il JSON.`,
            prompt: firstMessage,
            stream: false
        })
    })

    const data = await response.json();
    // console.log(data);
    
    return JSON.parse(data.response).chatTitle;

}


async function getPreviousChats(req,res){

    const user = req.user;

    let sql = "SELECT * FROM chats WHERE userId = ?";
    const [chats] = await db.query(sql, user.id);
    console.log(chats);

    res.status(200).json({
        previousChats: chats.map(chat => {return {buttonChatId: chat.Id, chatName: chat.ChatName}})
    })
    

}

async function getChat(req,res) {
    
    const {chatId} = req.params;

    console.log(chatId);

    let sql = "SELECT Content, Type FROM messages WHERE ChatId = ? ORDER BY Id ASC";
    const [messages] = await db.query(sql, [chatId]);
    console.log(messages);

    res.status(200).json({
        messages: messages.map(message => {
            return {
                type: message.Type,
                message: message.Content
            }
        })
    })
    
}

module.exports = {Chat, getPreviousChats, getChat}