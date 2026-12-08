import Notification from "./components/Notification";
import LoginForm from "./components/LoginForm";
import BlogForm from "./components/BlogForm";
import Blogs from "./components/Blogs";
import { Route, Routes } from "react-router-dom";
import Blog from "./components/Blog";
import { Container } from "@mui/material";
import NavBar from "./components/NavBar";
import ErrorBoundary from "./components/ErrorBoundry";
import NotFound from "./components/NotFound";

function App() {
  return (
    <div>
      <NavBar />
      <ErrorBoundary>
        <Notification />
        <Container disableGutters maxWidth="lg" sx={{ mt: 3 }}>
          <Routes>
            <Route
              path="/"
              element={
                <div>
                  <h2>blogs</h2>
                  <Blogs />
                </div>
              }
            />
            <Route
              path="/login"
              element={
                <div>
                  <h2>Log in to application</h2>
                  <LoginForm />
                </div>
              }
            />
            <Route path="/blogs/:id" element={<Blog />} />
            <Route
              path="/create"
              element={
                <div>
                  <h2>create new</h2>
                  <BlogForm />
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
