import Notification from "./components/Notification";
import { Route, Routes } from "react-router-dom";
import Blog from "./components/Blog";
import { Container } from "@mui/material";
import NavBar from "./components/NavBar";
import ErrorBoundary from "./components/ErrorBoundry";
import NotFound from "./components/NotFound";
import Blogs from "./pages/Blogs";
import LogIn from "./pages/LogIn";
import CreateBlog from "./pages/CreateBlog";
import Users from "./pages/Users";
import User from "./components/User";

function App() {
  return (
    <div>
      <NavBar />
      <ErrorBoundary>
        <Notification />
        <Container disableGutters maxWidth="md" sx={{ mt: 3 }}>
          <Routes>
            <Route path="/" element={<Blogs />} />
            <Route path="/login" element={<LogIn />} />
            <Route path="/blogs/:id" element={<Blog />} />
            <Route path="/create" element={<CreateBlog />} />
            <Route path="/users" element={<Users />} />
            <Route path="/users/:id" element={<User />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Container>
      </ErrorBoundary>
    </div>
  );
}

export default App;
