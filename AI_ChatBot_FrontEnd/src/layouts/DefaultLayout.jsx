import { Outlet } from "react-router-dom";
import Header from "../components/Header.jsx";

import { useEffect, useState } from "react";
import axios from "axios";
import { useToken } from "../contexts/tokenContext.jsx";

export default function DefaultLayout() {
  const { token, setToken } = useToken();

  useEffect(() => {
    axios
      .get("http://localhost:3333/checkToken", {
        withCredentials: true,
      })
      .then(({ data }) => {
        console.log(data);

        setToken(!data.error);
      })
      .catch((err) => {
        console.log(err.response.data);
      });
  });

  return (
    <div className="d-flex flex-column vh-100">
      <Header />

      <main className="container py-5 flex-grow-1 d-flex flex-column overflow-hidden">
        <Outlet />
      </main>
    </div>
  );
}
