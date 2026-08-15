import { useEffect, useState, useRef } from "react";
import "../css/input.css";
import axios from "axios";
import AiThinking from "../components/AiThinking";
import AiText from "../components/AiText";
import UserText from "../components/UserText";
import { useNavigate } from "react-router-dom";
import style from "../css/chatPage.module.css";

export default function ChatPage() {
  const messagesRef = useRef(null);

  const [userMessage, setUserMessage] = useState("");
  const [thinking, setThinking] = useState(false);
  const [chat, setChat] = useState([]);
  const [endAnimation, setEndAnimation] = useState(false);
  const [aiResponse, setAiResponse] = useState("");
  const [newChat, setNewChat] = useState(true);

  const [canScroll, setCanScroll] = useState(false);
  const [showTopFade, setShowTopFade] = useState(false);
  const [showBottomFade, setShowBottomFade] = useState(false);
  const [chatName, setChatName] = useState(null);
  const [chatId, setChatId] = useState(null);
  const [buttonChatId, setButtonChatId] = useState(null);
  const [previousChats, setPreviousChats] = useState([]);

  const abortController = useRef(null);

  const navigate = useNavigate();

  useEffect(() => {
    handleScroll();
    scrollToBottom();
  }, [chat, thinking]);

  useEffect(() => {
    return () => {
      if (abortController.current) {
        abortController.current.abort();
      }
    };
  }, []);

  useEffect(() => {
    axios
      .get("http://localhost:3333/api/previousChats", {
        withCredentials: true,
      })
      .then(({ data }) => {
        console.log(data);

        setPreviousChats(data.previousChats);
      });
  }, []);

  useEffect(() => {
    if (chatId) {
      setChat([]);
      if (newChat) setNewChat(false);
      axios
        .get(`http://localhost:3333/api/chat/${chatId}`, {
          withCredentials: true,
        })
        .then(({ data }) => {
          console.log(data);
          setChat(data.messages);
        });
    }
  }, [chatId]);

  const handleInput = (e) => {
    // console.log(e.target.value);

    setUserMessage(e.target.value);
  };

  const onFadeOut = () => {
    console.log("ON FADE OUT");

    setThinking(false);
    setEndAnimation(false);

    setChat((prev) => {
      console.log("Aggiungo AI");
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

    console.log(abortController.current);

    if (abortController.current) {
      console.log("Uccido la richiesta precedente...");
      abortController.current.abort();
    }

    const newController = new AbortController();
    abortController.current = newController;
    console.log(abortController.current);

    setNewChat(false);

    axios
      .post(
        "http://localhost:3333/api/chat",
        {
          userMessage: userMessage,
          chatId: chatId,
        },
        {
          signal: newController.signal,
          withCredentials: true,
        },
      )
      .then(({ data }) => {
        console.log(data);
        setEndAnimation(true);
        setAiResponse(data.aiResponse);
        console.log(chat);
        abortController.current = null;
        if (data.chatId) {
          // setChatId(data.chatId);
          setChatName(data.chatName);
          setButtonChatId(data.chatId);
          setPreviousChats([
            ...previousChats,
            {
              buttonChatId: data.chatId,
              chatName: data.chatName,
            },
          ]);
        }
        //Il messaggio dell AI viene salvato nell onFadeOut() che viene eseguita alla fine dell animazione del messaggio
      })
      .catch((err) => {
        if (axios.isCancel(err)) {
          console.log("Richiesta interrotta dall utente");
          setThinking(false);
        } else {
          console.log("Errore dal server");
          console.log(err.response);
          console.log(err.status);
          if (err.status == 401) {
            navigate("/signIn");
          }
        }
      });
  };

  const cancelRequest = () => {
    if (abortController.current) {
      abortController.current.abort(); // Usa il ref!
      abortController.current = null;
      setThinking(false);
    }
  };

  const newChatMode = () => {
    setNewChat(true);
    setChat([]);
    setChatId(null);
    setChatName(null);
    setButtonChatId(null);
  };

  return (
    <div className="d-flex gap-3 flex-grow-1 h-100 border-2 border rounded-4 p-4 overflow-hidden">
      <div
        className="border-end border-2 pe-3 text-center flex-shrink-0"
        style={{ width: "250px" }}
      >
        <h3>Chats</h3>
        <div className="d-flex flex-column border-bottom border-2 pb-2 gap-2">
          <button
            className="btn btn-light border border-2 d-flex justify-content-center align-items-center"
            onClick={newChatMode}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              className="bi bi-plus-circle"
              viewBox="0 0 16 16"
            >
              <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
              <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4" />
            </svg>
            <span className="flex-grow-1">New chat</span>
          </button>
          <button className="btn btn-light border border-2 d-flex justify-content-center align-items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              className="bi bi-search"
              viewBox="0 0 16 16"
            >
              <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
            </svg>
            <span className="flex-grow-1">Search chat</span>
          </button>
        </div>

        <div className="d-flex flex-column pb-2 gap-2 mt-3">
          {previousChats?.map((chat) => (
            <button
              type="button"
              key={chat.buttonChatId}
              className={`btn ${chat.buttonChatId == buttonChatId ? "bg-black text-light" : "btn-light"} border border-2 d-flex justify-content-center align-items-center`}
              onClick={(e) => {
                setChatId(chat.buttonChatId);
                setButtonChatId(chat.buttonChatId);
                setChatName(chat.chatName);
              }}
              // disabled={chat.chatId == chatId ? true : false}
            >
              <span className="flex-grow-1">{chat.chatName}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-grow-1 d-flex flex-column" style={{ minHeight: 0 }}>
        {/* Header fisso in alto */}
        <div className="text-center bg-light border border-2 mb-3 rounded-pill">
          <h3 className="m-0 py-2">{chatName || "Nuova chat"}</h3>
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
            {newChat && (
              <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center">
                <h1 className={`${style.fadeIn}`}>
                  Chiedi qualcosa all'assistente!
                </h1>
                <h5 className={`${style.fadeIn} ${style.subTitle}`}>
                  In cosa ti posso essere utile?
                </h5>
              </div>
            )}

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
            {thinking ? (
              <button
                type="button"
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
              </button>
            ) : (
              <button
                type="submit"
                className="btn bg-black text-white rounded-circle d-inline-flex align-items-center justify-content-center"
                style={{ width: "40px", height: "40px" }}
              >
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
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
