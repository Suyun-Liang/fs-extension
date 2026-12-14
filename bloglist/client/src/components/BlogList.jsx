import { Link as RouterLink } from "react-router-dom";
import useBlogs from "../hooks/useBlogs";
import { Box, Stack, Typography, Link } from "@mui/material";
function BlogList() {
  const { blogs, isPending, isError } = useBlogs();

  if (isPending) return <p>loading...</p>;
  if (isError) return <p>Failed to load blogs.</p>;
  return (
    <Stack spacing={3}>
      {blogs.map((blog) => (
        <BlogPreview key={blog.id} blog={blog} />
      ))}
    </Stack>
  );
}

function BlogPreview({ blog }) {
  return (
    <Box component="article">
      <Typography variant="h5" sx={{ fontWeight: 600 }}>
        <Link
          component={RouterLink}
          to={`/blogs/${blog.id}`}
          color="inherit"
          underline="hover"
        >
          {blog.title}
        </Link>
      </Typography>
      <Typography color="textSecondary" variant="body2">
        By {blog.author} · {blog.likes.length} likes
      </Typography>
      <Link component={RouterLink} to={`/blogs/${blog.id}`} underline="hover">
        Read more
      </Link>
    </Box>
  );
}

export default BlogList;
