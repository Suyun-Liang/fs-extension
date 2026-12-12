import { List, ListItem, Typography } from "@mui/material";

function Comments({ comments }) {
  return (
    <div>
      <Typography variant="body1">comments</Typography>
      <List sx={{ listStyle: "disc", pl: 4 }}>
        {comments.map((comment, i) => (
          <ListItem sx={{ display: "list-item", padding: 0 }} key={i}>
            {comment}
          </ListItem>
        ))}
      </List>
    </div>
  );
}

export default Comments;
