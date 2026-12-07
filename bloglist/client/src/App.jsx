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

function App() {
  const [blogs, setBlogs] = useState([]);
  const [user, setUser] = useState(null);
  const { showSuccess, showError } = useNotificationControls();
  const sortedBlogs = [...blogs].sort(
    (a, b) => b.likes.length - a.likes.length,
  );
  const navigate = useNavigate();
  // get blogs
  useEffect(() => {
    async function fetchBlogs() {
      const blogs = await blogService.getAll();
      setBlogs(blogs);
    }
    fetchBlogs();
  }, []);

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

  async function handleCreateBlog({ title, author, url }) {
    try {
      const newBlog = await blogService.create({ title, author, url });
      setBlogs((prevBlogs) => [...prevBlogs, newBlog]);
      showSuccess(`A new blog: ${title} by ${author} added`);
      navigate("/");
    } catch (error) {
      console.log(error);
      console.log(error.response);
      showError(error.response?.data?.error || "Create blog failed");
    }
  }

  async function handleToggleLike(blogId, userLikeBlog) {
    try {
      let updatedBlog;
      if (!userLikeBlog) {
        updatedBlog = await blogService.likeBlog(blogId);
      } else {
        updatedBlog = await blogService.unlikeBlog(blogId);
      }
      setBlogs((prevBlogs) =>
        prevBlogs.map((blog) =>
          blog.id === updatedBlog.id ? updatedBlog : blog,
        ),
      );
      return updatedBlog;
    } catch (error) {
      console.log(error.response);
      showError(error.response?.data?.error || "update Like failed");
    }
  }

  async function handleDeleteBlog(blogId) {
    try {
      await blogService.deleteBlog(blogId);
      setBlogs((prevBlogs) => prevBlogs.filter((blog) => blog.id !== blogId));
      return true;
    } catch (error) {
      console.log(error.response);
      showError(error.response?.data?.error || "delete blog failed");
      return false;
    }
  }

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
                  <Blogs blogs={sortedBlogs} />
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
                  onToggleLike={handleToggleLike}
                  currentUserId={user?.id}
                  onDeleteBlog={handleDeleteBlog}
                />
              }
            />
            <Route
              path="/create"
              element={
                <div>
                  <h2>create new</h2>
                  <BlogForm onCreateBlog={handleCreateBlog} />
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
