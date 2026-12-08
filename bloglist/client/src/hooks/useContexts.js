import { useContext } from "react";
import { UserContext, UserDispatchContext } from "../contexts/UserContext";

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a Provider");
  }
  return context;
}
export function useUserDispatch() {
  const context = useContext(UserDispatchContext);
  if (!context) {
    throw new Error("useUserDispatch must be used within a Provider");
  }
  return context;
}
