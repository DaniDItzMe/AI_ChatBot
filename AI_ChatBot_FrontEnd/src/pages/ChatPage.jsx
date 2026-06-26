import { useEffect, useState, useRef } from "react";
import "../css/input.css";
import axios from "axios";
import AiThinking from "../components/AiThinking";
import AiText from "../components/AiText";
import UserText from "../components/UserText";

export default function ChatPage() {
  const messagesRef = useRef(null);

  const [userMessage, setUserMessage] = useState("");
  const [thinking, setThinking] = useState(false);
  const [chat, setChat] = useState([]);
  const [endAnimation, setEndAnimation] = useState(false);
  const [aiResponse, setAiResponse] = useState("");

  const [canScroll, setCanScroll] = useState(false);
  const [showTopFade, setShowTopFade] = useState(false);
  const [showBottomFade, setShowBottomFade] = useState(false);

  const [controller, setController] = useState(null);

  useEffect(() => {
    handleScroll();
    scrollToBottom();

    return () => {
      controller?.abort();
    };
  }, [chat, thinking]);

  const handleInput = (e) => {
    // console.log(e.target.value);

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

  const handleScroll = () => {
    const el = messagesRef.current;
    if (!el) return;

    const { scrollTop, scrollHeight, clientHeight } = el;

    const isScrollable = scrollHeight > clientHeight;
    setCanScroll(isScrollable);

    if (!isScrollable) {
      setShowTopFade(false);
      setShowBottomFade(false);
      return;
    }

    setShowTopFade(scrollTop > 0);
    setShowBottomFade(scrollTop + clientHeight < scrollHeight - 1);
  };

  const scrollToBottom = () => {
    const el = messagesRef.current;
    if (!el) return;

    el.scrollTo({
      top: el.scrollHeight,
      behavior: "smooth",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("SUBMITTING");

    if (userMessage == "") {
      return;
    }

    setThinking(true);
    setChat([
      ...chat,
      {
        type: "user",
        message: userMessage,
      },
    ]);
    setUserMessage("");

    const newController = new AbortController();
    setController(newController);

    axios
      .post(
        "http://localhost:3333/api/chat",
        {
          userMessage: userMessage,
        },
        {
          signal: newController.signal,
        },
      )
      .then(({ data }) => {
        console.log(data);
        setEndAnimation(true);
        setAiResponse(data.response);
      })
      .catch((err) => {
        if (axios.isCancel(err)) {
          console.log("Richiesta interrotta dall utente");
          setThinking(false);
        } else {
          console.log("Errore dal server");
        }
      });
  };

  const cancelRequest = () => {
    if (controller) {
      controller.abort();
    }
  };

  return (
    <div className="d-flex gap-3 flex-grow-1 h-100 border-2 border rounded-4 p-4 overflow-hidden">
      <div
        className="border-end border-2 pe-3 text-center flex-shrink-0"
        style={{ width: "250px" }}
      >
        <h2>Previous chats</h2>
      </div>

      <div className="flex-grow-1 d-flex flex-column" style={{ minHeight: 0 }}>
        {/* Header fisso in alto */}
        <div className="text-center">
          <h2>Chat Name</h2>
        </div>

        <div
          className="flex-grow-1 d-flex flex-column position-relative"
          style={{ minHeight: 0 }}
        >
          {/* TOP FADE */}
          {showTopFade && <div className="chat-fade-top" />}

          {/* MESSAGES */}
          <div
            ref={messagesRef}
            onScroll={handleScroll}
            className="flex-grow-1 overflow-auto py-3 d-flex flex-column gap-3 no-scrollbar"
            style={{ minHeight: 0 }}
          >
            {chat.map((message, index) =>
              message.type === "user" ? (
                <UserText key={index} message={message.message} />
              ) : (
                <AiText key={index} message={message.message} />
              ),
            )}

            {/* <AiText message={"ciao"}></AiText> */}

            {thinking && (
              <AiThinking isEnding={endAnimation} onFadeOut={onFadeOut} />
            )}
          </div>

          {/* BOTTOM FADE */}
          {showBottomFade && <div className="chat-fade-bottom" />}
        </div>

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
              className="btn bg-black text-white rounded-circle d-inline-flex align-items-center justify-content-center"
              style={{ width: "40px", height: "40px" }}
              onClick={
                thinking
                  ? () => {
                      cancelRequest();
                    }
                  : () => {}
              }
            >
              {thinking ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="currentColor"
                  className="bi bi-square-fill"
                  viewBox="0 0 16 16"
                >
                  <path d="M0 2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2z" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="currentColor"
                  className="bi bi-play-fill"
                  viewBox="0 0 16 16"
                  style={{ scale: "150%" }}
                >
                  <path d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393" />
                </svg>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
