import { useParams, Navigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import userService from "../services/users";
import {
  CircularProgress,
  Paper,
  Stack,
  Typography,
  List,
  ListItem,
} from "@mui/material";

function User() {
  const { id } = useParams();
  const result = useQuery({
    queryKey: ["users", id],
    queryFn: () => userService.getById(id),
  });
  const user = result.data;
  if (result.isError) {
    if (result.error.response?.status === 404) {
      return <Navigate to="/not-found" replace />;
    }
    return <Typography color="error">Failed to load user.</Typography>;
  }
  if (result.isPending) return <CircularProgress aria-label="Loading…" />;
  return (
    <Paper sx={{ p: 3, maxWidth: 700 }}>
      <Stack spacing={1.5}>
        <Typography variant="h5">{user.name}</Typography>
        <Typography color="textSecondary">
          {user.blogs.length === 0 ? "no added blog yet..." : "added blogs"}
        </Typography>

        <List sx={{ listStyle: "disc", pl: 4 }}>
          {user.blogs.map((blog) => (
            <ListItem sx={{ display: "list-item" }} key={blog.id}>
              {blog.title}
            </ListItem>
          ))}
        </List>
      </Stack>
    </Paper>
  );
}

export default User;
