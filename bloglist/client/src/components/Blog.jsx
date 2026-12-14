import { Navigate, useParams } from "react-router-dom";
import blogService from "../services/blogs";
import {
  Paper,
  Stack,
  Typography,
  Link,
  Button,
  CircularProgress,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useUser } from "../hooks/useContexts";
import useBlogs from "../hooks/useBlogs";
import CommentList from "./CommentList";

const Blog = () => {
  const { id } = useParams();
  const user = useUser();
  const { blogs, isPending, isError, toggleLike, deleteBlog } = useBlogs();
  const currentUserId = user?.id;
  const blog = blogs?.find((blog) => blog.id === id);
  const userLikeBlog = blog?.likes?.includes(currentUserId);
  // user logged in && user is the creator of this blog
  const canCurrentUserDeleteBlog =
    !!currentUserId && blog?.user?.id === currentUserId;

  function handleLikeClick() {
    toggleLike(blog);
  }

  function handleDeleteClick() {
    const isConfirmed = window.confirm(
      `Remove blog ${blog.title} by ${blog.author}`,
    );
    if (!isConfirmed) return;
    deleteBlog(blog.id);
  }

  if (isPending) return <CircularProgress aria-label="Loading…" />;
  if (isError) {
    return <Typography color="error">Failed to load blog.</Typography>;
  }
  if (!blog) {
    <Navigate to="/not-found" replace />;
  }
  if (!blog.user) throw new Error("Blog creator is missing");

  return (
    <Paper sx={{ p: 3, maxWidth: 700 }}>
      <Stack spacing={1.5}>
        <Typography variant="h5">{blog.title}</Typography>
        <Typography color="textSecondary">by {blog.author}</Typography>

        <Link href={blog.url}>{blog.url}</Link>
        <Typography variant="body2" color="textSecondary">
          Added by {blog.user?.name}
        </Typography>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <Typography>{blog.likes.length} likes</Typography>
          {currentUserId && (
            <Button variant="outlined" onClick={handleLikeClick}>
              {!userLikeBlog ? "like" : "unlike"}
            </Button>
          )}

          {canCurrentUserDeleteBlog && (
            <Button
              variant="outlined"
              color="error"
              onClick={handleDeleteClick}
            >
              delete
            </Button>
          )}
        </Stack>
        <CommentList comments={blog.comments} />
      </Stack>
    </Paper>
  );
};

export default Blog;
