import authCss from "../css/auth.module.css";
import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useToken } from "../contexts/tokenContext";

export default function SignInPage() {
  const navigate = useNavigate();
  const { token, setToken } = useToken();

  const [formData, setFormData] = useState({
    email: "td.danix@gmail.com",
    password: "Abcdef8*",
  });

  const [loading, setLoading] = useState(false);

  const [passwordVisible, setPasswordVisible] = useState(false);

  const [formError, setFormError] = useState({
    error: false,
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);

    if (formData.email == "" || formData.password == "") {
      setFormError({
        error: true,
        message: "You must fill all fields",
      });
      return;
    }

    setLoading(true);

    axios
      .post("http://localhost:3333/auth/signIn", formData, {
        withCredentials: true,
      })
      .then(({ data }) => {
        console.log(data);

        setFormError({
          error: data.error,
          message: data.message,
        });
        if (!data.error) navigate("/chat");

        setLoading(false);
        setToken(true);
      })
      .catch((err) => {
        const data = err.response.data;
        console.log(data);

        setFormError({
          error: data.error,
          message: data.message,
        });
        setLoading(false);
      });
  };

  return (
    <div className="d-flex justify-content-center align-items-center flex-grow-1">
      <div
        className="text-center border border-2 rounded-3 p-5"
        style={{ minWidth: "500px" }}
      >
        <form action="" onSubmit={handleSubmit}>
          <h1 className="mb-5">Sign in</h1>

          <div className="form-floating mb-3">
            <input
              type="email"
              className="form-control"
              id="email"
              placeholder="name@example.com"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <label htmlFor="email">Email address</label>
          </div>
          <div className="d-flex justify-content-center align-items-center gap-3">
            <div className="form-floating flex-grow-1 position-relative">
              <input
                type={passwordVisible ? "text" : "password"}
                className="form-control pe-5"
                id="password"
                placeholder="Password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <label htmlFor="password">Password</label>
              <div className={`position-absolute ${authCss.eye}`}>
                <button
                  type="button"
                  className={`btn ${authCss.no_focus}`}
                  onClick={() => setPasswordVisible(!passwordVisible)}
                >
                  {passwordVisible ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="23"
                      height="23"
                      fill="currentColor"
                      className="bi bi-eye-slash"
                      viewBox="0 0 16 16"
                    >
                      <path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7 7 0 0 0-2.79.588l.77.771A6 6 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755q-.247.248-.517.486z" />
                      <path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829" />
                      <path d="M3.35 5.47q-.27.24-.518.487A13 13 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7 7 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12z" />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="23"
                      height="23"
                      fill="currentColor"
                      className="bi bi-eye"
                      viewBox="0 0 16 16"
                    >
                      <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8M1.173 8a13 13 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5s3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5s-3.879-1.168-5.168-2.457A13 13 0 0 1 1.172 8z" />
                      <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>

          {formError.error && (
            <div className="mt-5">
              <span className="text-danger fw-bold">{formError.message}</span>
            </div>
          )}

          <div className="d-flex my-5">
            <button
              type="submit"
              className={`btn btn-dark w-100 fs-4 ${loading ? "disabled" : ""}`}
            >
              {loading ? (
                <div className="spinner-border" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              ) : (
                <span>Sign in</span>
              )}
            </button>
          </div>
          <Link to={"/signUp"} className="text-dark">
            Non hai un account? Registrati!
          </Link>
        </form>
      </div>
    </div>
  );
}
