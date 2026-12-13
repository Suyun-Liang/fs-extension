import { List, ListItem, Typography, Stack } from "@mui/material";
import CommentForm from "./CommentForm";
import { useUser } from "../hooks/useContexts";

function CommentList({ comments }) {
  const user = useUser();

  return (
    <Stack spacing={0.5}>
      <Typography variant="body1">comments</Typography>
      {user?.id && <CommentForm />}
      {comments.length > 0 && (
        <List sx={{ listStyle: "disc", pl: 4 }}>
          {comments.map((comment, i) => (
            <ListItem sx={{ display: "list-item", padding: 0 }} key={i}>
              {comment}
            </ListItem>
          ))}
        </List>
      )}
    </Stack>
  );
}

export default CommentList;
