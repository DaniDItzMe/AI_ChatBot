import axios from "axios";
import { useEffect, useState } from "react";
import { OverlayTrigger, Popover } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import PopOver from "../components/PopOver";
import authCss from "../css/auth.module.css";

export default function SignUpPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "Daniele",
    surname: "Trio",
    username: "DaniD",
    email: "td.danix@gmail.com",
    password: "Abcdef8*",
    age: 20,
  });

  const [loading, setLoading] = useState(false);

  const [passwordRules, setpasswordRules] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false,
  });

  const [passwordValidate, setPasswordValidate] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);

  const passwordPopOver = (
    <Popover id="password_popover">
      <Popover.Header
        className={
          passwordValidate ? "bg-success text-white" : "bg-danger text-white"
        }
      >
        Password Security
      </Popover.Header>
      <Popover.Body>
        <PopOver passwordRules={passwordRules}></PopOver>
      </Popover.Body>
    </Popover>
  );

  const [formError, setFormError] = useState({
    error: false,
    message: "",
  });

  const handleChange = (e) => {
    if (e.target.name == "password") {
      const passwordRules = validatePassword(e.target.value);
      console.log(passwordRules);
      setpasswordRules(passwordRules);
      let c = 0;
      for (let prop in passwordRules) {
        if (passwordRules[prop]) {
          c++;
        }
      }
      if (c == Object.keys(passwordRules).length) {
        console.log(c);

        setPasswordValidate(true);
      } else {
        setPasswordValidate(false);
      }
    }

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  function validatePassword(pw) {
    return {
      length: pw.length >= 8,
      uppercase: /[A-Z]/.test(pw),
      lowercase: /[a-z]/.test(pw),
      number: /[0-9]/.test(pw),
      special: /[^A-Za-z0-9]/.test(pw),
    };
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);

    if (
      formData.name == "" ||
      formData.surname == "" ||
      formData.username == "" ||
      formData.email == "" ||
      formData.password == "" ||
      formData.age == ""
    ) {
      setFormError({
        error: true,
        message: "You must fill all fields",
      });
      return;
    }

    if (formData.age < 18) {
      setFormError({
        error: true,
        message: "You must be 18 years old",
      });
      return;
    }

    const passwordRules = validatePassword(formData.password);
    for (let prop in passwordRules) {
      if (!passwordRules[prop]) {
        console.log("La password non rispetta questo criterio: " + prop);
        setFormError({
          error: true,
          message: "Password not validated for this policy: " + prop,
        });
        setPasswordValidate(false);
        return;
      }
    }
    setPasswordValidate(true);
    setLoading(true);

    axios
      .post("http://localhost:3333/auth/signUp", formData, {
        withCredentials: true,
      })
      .then(({ data }) => {
        console.log(data);

        if (data.error) {
          setFormError({
            error: data.error,
            message: data.message,
          });
        } else {
          navigate("/chat");
        }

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
          <h1 className="mb-5">Sign up</h1>
          <div className="form-floating mb-3">
            <input
              type="text"
              className="form-control"
              id="name"
              placeholder="name@example.com"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <label htmlFor="name">Name</label>
          </div>
          <div className="form-floating mb-3">
            <input
              type="text"
              className="form-control"
              id="surname"
              placeholder="name@example.com"
              name="surname"
              value={formData.surname}
              onChange={handleChange}
              required
            />
            <label htmlFor="surname">Surname</label>
          </div>
          <div className="form-floating mb-3">
            <input
              type="text"
              className="form-control"
              id="username"
              placeholder="name@example.com"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
            />
            <label htmlFor="username">Username</label>
          </div>
          <div className="form-floating mb-3">
            <input
              type="number"
              className="form-control"
              id="age"
              placeholder="name@example.com"
              name="age"
              value={formData.age}
              onChange={handleChange}
              required
            />
            <label htmlFor="age">Age</label>
          </div>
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
            <div>
              <OverlayTrigger
                trigger="click"
                placement="right"
                overlay={passwordPopOver}
              >
                <button type="button" className={`btn ${authCss.no_focus}`}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="23"
                    height="23"
                    fill="currentColor"
                    className="bi bi-info-circle"
                    viewBox="0 0 16 16"
                  >
                    <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
                    <path d="m8.93 6.588-2.29.287-.082.38.45.083c.294.07.352.176.288.469l-.738 3.468c-.194.897.105 1.319.808 1.319.545 0 1.178-.252 1.465-.598l.088-.416c-.2.176-.492.246-.686.246-.275 0-.375-.193-.304-.533zM9 4.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0" />
                  </svg>
                </button>
              </OverlayTrigger>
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
                <span>Sign up</span>
              )}
            </button>
          </div>
          <Link to={"/signIn"} className="text-dark">
            Hai già un account? Accedi!
          </Link>
        </form>
      </div>
    </div>
  );
}
