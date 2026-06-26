import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const nav = useNavigate();

  return (
    <div className="d-flex justify-content-center align-items-center flex-grow-1">
      <div className="text-center">
        {/* <span className="d-block">
          <h1>La nostra AI</h1>
        </span>
        <span className="d-block">
          <h1>La nostra AI</h1>
        </span> */}
        <h1 style={{ fontSize: "6rem" }}>LA NOSTRA AI</h1>
        <h1 style={{ fontSize: "3rem" }}>IL TUO FUTURO</h1>
        <button
          type="button"
          className="btn btn-dark rounded-pill fw-bold mt-3 px-5
          py-3"
          style={{ fontSize: "2rem" }}
          onClick={() => nav("/chat")}
        >
          Inizia a chattare
        </button>
      </div>
    </div>
  );
}
