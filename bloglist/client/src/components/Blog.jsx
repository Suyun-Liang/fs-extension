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
import Comments from "./Comments";

const Blog = () => {
  const { id } = useParams();
  const user = useUser();
  const { toggleLike, deleteBlog } = useBlogs();
  const currentUserId = user?.id;
  const result = useQuery({
    queryKey: ["blogs", id],
    queryFn: () => blogService.getById(id),
  });
  const blog = result.data;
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

  if (result.isError) {
    if (result.error.response?.status === 404) {
      return <Navigate to="/not-found" replace />;
    }
    return <Typography color="error">Failed to load blog.</Typography>;
  }
  if (result.isPending) return <CircularProgress aria-label="Loading…" />;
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
        {blog.comments.length > 0 && <Comments comments={blog.comments} />}
      </Stack>
    </Paper>
  );
};

export default Blog;
