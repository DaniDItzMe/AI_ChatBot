import { useEffect, useState } from "react";
import "../css/input.css";
import axios from "axios";
import AiThinking from "../components/AiThinking";
import AiText from "../components/AiText";
import UserText from "../components/UserText";

export default function Chat() {
  const [userMessage, setUserMessage] = useState("");
  const [thinking, setThinking] = useState(false);
  const [chat, setChat] = useState([]);
  const [endAnimation, setEndAnimation] = useState(false);
  const [aiResponse, setAiResponse] = useState("");

  useEffect(() => {
    console.log(userMessage);
  }, [chat, userMessage]);

  const handleInput = (e) => {
    console.log(e.target.value);

    setUserMessage(e.target.value);
  };

  const onFadeOut = () => {
    setThinking(false);
    setEndAnimation(false);
    setChat((prev) => {
      return [
        ...prev,
        {
          type: "ai",
          message: aiResponse,
        },
      ];
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("SUBMITTING");
    setThinking(true);
    setChat([
      ...chat,
      {
        type: "user",
        message: userMessage,
      },
    ]);
    setUserMessage("");

    axios
      .post("http://localhost:3333/api/chat", {
        userMessage: userMessage,
      })
      .then(({ data }) => {
        console.log(data);
        setEndAnimation(true);
        setAiResponse(data.response);
      });
  };
  return (
    <div className="d-flex gap-3 flex-grow-1 h-100 border-2 border rounded-4 p-4">
      <div
        className="border-end border-2 pe-3 text-center flex-shrink-0"
        style={{ width: "250px" }}
      >
        <h2>Previous chats</h2>
      </div>

      <div className="flex-grow-1 d-flex flex-column">
        {/* Header fisso in alto */}
        <div className="text-center">
          <h2>Chat Name</h2>
        </div>

        <div className="flex-grow-1 overflow-auto py-3 d-flex flex-column">
          {chat.map((message, index) =>
            message.type === "user" ? (
              <UserText key={index} message={message.message} />
            ) : (
              <AiText key={index} message={message.message} />
            ),
          )}
          {thinking && (
            <AiThinking isEnding={endAnimation} onFadeOut={onFadeOut} />
          )}
        </div>

        {/* Input fisso in basso */}
        <div className="d-flex justify-content-center border border-1 border-black px-4 py-3 rounded-5">
          <form
            className="d-flex align-items-center fs-5 gap-3 flex-grow-1"
            onSubmit={handleSubmit}
          >
            <input
              className="flex-grow-1 border-0"
              type="text"
              placeholder="Chiedi qualcosa..."
              value={userMessage}
              onChange={(e) => handleInput(e)}
              disabled={thinking}
            />
            <button
              type="submit"
              className="btn btn-success rounded-circle d-inline-flex align-items-center justify-content-center"
              style={{ width: "40px", height: "40px" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                className="bi bi-send-fill" // Ricorda di usare className al posto di className in React
                viewBox="0 0 16 16"
              >
                <path d="M15.964.686a.5.5 0 0 0-.65-.65L.767 5.855H.766l-.452.18a.5.5 0 0 0-.082.887l.41.26.001.002 4.995 3.178 3.178 4.995.002.002.26.41a.5.5 0 0 0 .886-.083zm-1.833 1.89L6.637 10.07l-.215-.338a.5.5 0 0 0-.154-.154l-.338-.215 7.494-7.494 1.178-.471z" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
