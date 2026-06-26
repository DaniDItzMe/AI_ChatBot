async function Chat(req,res){
    const {userMessage} = req.body;
    console.log(userMessage);
    
    console.log("Chatting");

    const aiResponse = await AiResponse(userMessage);

    res.json({
        message:"Chatting",
        response: aiResponse
    })
    

}

async function AiResponse(message){
    const response = await fetch("http://localhost:11434/api/chat", {
        method:"POST",
        body:JSON.stringify({
            model:"qwen3.6",
            messages:[
                {

                    role:"user",
                    content:message
                }
            ],
            stream: false
        })
    })

    const data = await response.json();

    return data.message.content
}

module.exports = {Chat}