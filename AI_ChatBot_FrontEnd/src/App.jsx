import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DefaultLayout from "./layouts/DefaultLayout";
import HomePage from "./pages/HomePage";
import ChatPage from "./pages/ChatPage";
import SignUpPage from "./pages/SignUpPage";
import SignInPage from "./pages/SignInPage";
import { TokenProvider } from "./contexts/tokenContext";
function App() {
  return (
    <>
      <TokenProvider>
        <Router>
          <Routes>
            <Route element={<DefaultLayout />}>
              <Route index element={<HomePage />} />
              <Route path="/chat" element={<ChatPage />} />
              <Route path="/signUp" element={<SignUpPage />} />
              <Route path="/signIn" element={<SignInPage />} />
            </Route>
          </Routes>
        </Router>
      </TokenProvider>
    </>
  );
}

export default App;
