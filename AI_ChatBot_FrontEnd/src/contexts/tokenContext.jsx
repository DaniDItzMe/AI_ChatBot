import { createContext, useContext, useState } from "react";

const context = createContext();

export function TokenProvider({ children }) {
  const [token, setToken] = useState(false);

  return (
    <context.Provider value={{ token: token, setToken: setToken }}>
      {children}
    </context.Provider>
  );
}

export function useToken() {
  return useContext(context);
}
