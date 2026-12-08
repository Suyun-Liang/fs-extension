import { createContext, useEffect, useReducer } from "react";
import blogService from "../services/blogs";

export const UserContext = createContext(undefined);
export const UserDispatchContext = createContext(undefined);

export default function UserProvider({ children }) {
  const [user, dispatch] = useReducer(userReducer, initialUser);

  // restore the login state
  useEffect(() => {
    const rawLoggedInUser = window.localStorage.getItem("loggedBlogUser");
    if (rawLoggedInUser) {
      const loggedInUser = JSON.parse(rawLoggedInUser);
      dispatch({ type: "login", payload: loggedInUser });
      blogService.setToken(loggedInUser.token);
    }
  }, []);

  return (
    <UserContext value={user}>
      <UserDispatchContext value={dispatch}>{children}</UserDispatchContext>
    </UserContext>
  );
}

function userReducer(user, action) {
  switch (action.type) {
    case "login": {
      return action.payload;
    }
    case "logout": {
      return null;
    }
    default: {
      throw Error("Unknown action: " + action.type);
    }
  }
}

const initialUser = null;
