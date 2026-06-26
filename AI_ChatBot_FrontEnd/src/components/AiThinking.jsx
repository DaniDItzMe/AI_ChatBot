export default function AiThinking({ isEnding, onFadeOut }) {
  return (
    <div
      className={`p-3 bg-body-secondary text-black rounded-4 align-self-start ms-4 text-break aiMessage ${isEnding ? "fadeOut" : ""} aiThinking`}
      style={{ width: "fit-content", maxWidth: "40%" }}
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget && isEnding) {
          onFadeOut();
        }
      }}
    >
      <span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="currentColor"
          className="bi bi-dot dot1"
          viewBox="0 0 16 16"
          style={{ scale: "400%" }}
        >
          <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3" />
        </svg>
        &nbsp;
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="currentColor"
          className="bi bi-dot dot2"
          viewBox="0 0 16 16"
          style={{ scale: "400%" }}
        >
          <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3" />
        </svg>
        &nbsp;
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="currentColor"
          className="bi bi-dot dot3"
          viewBox="0 0 16 16"
          style={{ scale: "400%" }}
        >
          <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3" />
        </svg>
      </span>
    </div>
  );
}
