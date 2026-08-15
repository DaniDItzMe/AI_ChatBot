import { useNavigate } from "react-router-dom";
import home from "../css/home.module.css";

export default function HomePage() {
  const nav = useNavigate();

  return (
    <div className="d-flex justify-content-center align-items-center flex-grow-1">
      <div className="text-center">
        <h1
          className={`${home.textAnimation} title`}
          style={{ fontSize: "6rem" }}
        >
          LA NOSTRA AI
        </h1>
        <h1
          className={`${home.textAnimation} ${home.subTitle}`}
          style={{ fontSize: "3rem" }}
        >
          IL TUO FUTURO
        </h1>
        <button
          type="button"
          className={`btn btn-dark rounded-pill fw-bold mt-3 px-5 py-3 ${home.textAnimation} ${home.btn}`}
          style={{ fontSize: "2rem" }}
          onClick={() => nav("/chat")}
        >
          Provala subito
        </button>
      </div>
    </div>
  );
}
