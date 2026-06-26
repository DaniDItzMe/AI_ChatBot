import { Outlet } from "react-router-dom";
import Header from "../components/Header.jsx";

export default function DefaultLayout() {
  return (
    <>
      <div className="d-flex flex-column" style={{ minHeight: "100vh" }}>
        <Header />

        <main className="container py-5 flex-grow-1 d-flex flex-column">
          <Outlet />
        </main>
      </div>
    </>
  );
}
