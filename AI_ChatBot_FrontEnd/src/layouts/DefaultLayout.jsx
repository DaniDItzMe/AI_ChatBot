import { Outlet } from "react-router-dom";
import Header from "../components/Header.jsx";

export default function DefaultLayout() {
  return (
    <div className="d-flex flex-column vh-100">
      <Header />

      <main className="container py-5 flex-grow-1 d-flex flex-column overflow-hidden">
        <Outlet />
      </main>
    </div>
  );
}
