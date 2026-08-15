import axios from "axios";
import { NavLink, Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useToken } from "../contexts/tokenContext";
export default function Header() {
  const navigate = useNavigate();
  const { token, setToken } = useToken();
  const signOut = (e) => {
    axios
      .post("http://localhost:3333/auth/signOut", null, {
        withCredentials: true,
      })
      .then(({ data }) => {
        console.log(data);
        if (!data.error) {
          setToken(false);
          navigate("/");
        }
      });
  };

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid d-flex">
        <span className="navbar-brand" href="#">
          DaniD's Chat bot
        </span>
        <div
          className=" e d-flex justify-content-center"
          id="navbarSupportedContent"
        >
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink
                className="nav-link fw-bold fs-5"
                aria-current="page"
                to="/"
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link fw-bold fs-5" to="/chat">
                Chat
              </NavLink>
            </li>
          </ul>
        </div>
        <div className="d-flex gap-3">
          {token ? (
            <button className="btn btn-danger rounded-3" onClick={signOut}>
              Sign out
            </button>
          ) : (
            <>
              <button
                className="btn btn-dark rounded-3"
                onClick={() => navigate("/signIn")}
              >
                Sign in
              </button>
              <button
                className="btn btn-dark rounded-3"
                onClick={() => navigate("/signUp")}
              >
                Sign up
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
