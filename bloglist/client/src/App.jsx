import { useState, useEffect, useRef } from "react";
import blogService from "./services/blogs";
import loginService from "./services/login";
import Notification from "./components/Notification";
import LoginForm from "./components/LoginForm";
import BlogForm from "./components/BlogForm";
import Blogs from "./components/Blogs";
import { Route, Routes, useNavigate } from "react-router-dom";
import Blog from "./components/Blog";
import { Container } from "@mui/material";
import NavBar from "./components/NavBar";
import ErrorBoundary from "./components/ErrorBoundry";
import NotFound from "./components/NotFound";
import { useNotificationControls } from "./stores/notificationStore";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

function App() {
  const [user, setUser] = useState(null);
  const { showSuccess, showError } = useNotificationControls();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const result = useQuery({
    queryKey: ["blogs"],
    queryFn: blogService.getAll,
    select: (blogs) =>
      [...blogs].sort((a, b) => b.likes.length - a.likes.length),
  });

  // add a blog
  const createBlogMutation = useMutation({
    mutationFn: blogService.create,
    onSuccess: (newBlog) => {
      queryClient.setQueryData(["blogs"], (oldBlogs = []) => [
        ...oldBlogs,
        newBlog,
      ]);
      showSuccess(`A new blog: ${newBlog.title} by ${newBlog.author} added`);
      navigate("/");
    },
    onError: (error) => {
      console.log(error);
      console.log(error.response);
      showError(error.response?.data?.error || "Create blog failed");
    },
  });
  //toggle like a blog
  const toggleLikeMutation = useMutation({
    mutationFn: (blog) => {
      if (!user) throw new Error("Please log in first");
      const userLikeBlog = blog?.likes?.includes(user.id);
      return !userLikeBlog
        ? blogService.likeBlog(blog.id)
        : blogService.unlikeBlog(blog.id);
    },
    onSuccess: (updatedBlog) => {
      queryClient.setQueryData(["blogs"], (oldBlogs = []) =>
        oldBlogs.map((blog) =>
          blog.id === updatedBlog.id ? updatedBlog : blog,
        ),
      );
      queryClient.setQueryData(["blogs", updatedBlog.id], updatedBlog);
    },
    onError: (error) => {
      console.log(error.response);
      showError(error.response?.data?.error || "update Like failed");
    },
  });
  //delete a blog
  const deleteBlogMutation = useMutation({
    mutationFn: blogService.deleteBlog,
    onSuccess: (_, blogId) => {
      queryClient.setQueryData(["blogs"], (oldBlogs = []) =>
        oldBlogs.filter((blog) => blog.id !== blogId),
      );
      navigate("/");
    },
    onError: (error) => {
      console.log(error.response);
      showError(error.response?.data?.error || "delete blog failed");
    },
  });

  // renew the login state
  useEffect(() => {
    const rawLoggedInUser = window.localStorage.getItem("loggedBlogUser");
    if (rawLoggedInUser) {
      const loggedInUser = JSON.parse(rawLoggedInUser);
      setUser(loggedInUser);
      blogService.setToken(loggedInUser.token);
    }
  }, []);

  async function handleLogin({ username, password }) {
    try {
      const user = await loginService.login({ username, password });

      window.localStorage.setItem("loggedBlogUser", JSON.stringify(user));
      blogService.setToken(user.token);
      setUser(user);
      navigate("/");
    } catch (error) {
      console.log(error.response);
      showError(error.response?.data?.error || "Login failed");
    }
  }

  function handleLogout() {
    setUser(null);
    window.localStorage.removeItem("loggedBlogUser");
    blogService.setToken(null);
    navigate("/");
  }

  if (result.isPending) return <p>loading...</p>;
  if (result.isError) return <p>Failed to load blogs.</p>;
  return (
    <div>
      <NavBar user={user} onLogout={handleLogout} />
      <ErrorBoundary>
        <Notification />
        <Container disableGutters maxWidth="lg" sx={{ mt: 3 }}>
          <Routes>
            <Route
              path="/"
              element={
                <div>
                  <h2>blogs</h2>
                  <Blogs blogs={result?.data} />
                </div>
              }
            />
            <Route
              path="/login"
              element={
                <div>
                  <h2>Log in to application</h2>
                  <LoginForm onLogin={handleLogin} />
                </div>
              }
            />
            <Route
              path="/blogs/:id"
              element={
                <Blog
                  onToggleLike={toggleLikeMutation.mutate}
                  currentUserId={user?.id}
                  onDeleteBlog={deleteBlogMutation.mutate}
                />
              }
            />
            <Route
              path="/create"
              element={
                <div>
                  <h2>create new</h2>
                  <BlogForm onCreateBlog={createBlogMutation.mutateAsync} />
                </div>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Container>
      </ErrorBoundary>
    </div>
  );
}

export default App;
