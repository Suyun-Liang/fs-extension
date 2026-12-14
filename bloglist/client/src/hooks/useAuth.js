import { useUser, useUserDispatch } from "./useContexts";
import blogService from "../services/blogs";
import { useMutation } from "@tanstack/react-query";
import loginService from "../services/login";
import { useNotificationControls } from "../stores/notificationStore";
import { useNavigate } from "react-router-dom";
import persistentUserService from "../services/persistentUser";

export default function useAuth() {
  const user = useUser();
  const dispatch = useUserDispatch();
  const { showError } = useNotificationControls();
  const navigate = useNavigate();

  //user login
  const loginUserMutation = useMutation({
    mutationFn: loginService.login,
    onSuccess: (user) => {
      setAuthState(user);
      navigate("/");
    },
    onError: (error) => {
      console.log(error.response);
      showError(error.response?.data?.error || "Login failed");
    },
  });

  function handleLogout() {
    clearAuthState();
    navigate("/");
  }

  function setAuthState(user) {
    persistentUserService.saveUser(user);
    blogService.setToken(user.token);
    dispatch({ type: "login", payload: user });
  }

  function clearAuthState() {
    persistentUserService.removeUser();
    dispatch({ type: "logout" });
    blogService.setToken(null);
  }

  return {
    user,
    login: loginUserMutation.mutateAsync,
    logout: handleLogout,
    isLoggingIn: loginUserMutation.isPending,
  };
}
