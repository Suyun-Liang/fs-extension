import { Button, TextField, Stack } from "@mui/material";
import { useState } from "react";
import useBlogs from "../hooks/useBlogs";
import { useParams } from "react-router-dom";

function CommentForm() {
  const { id } = useParams();
  const [comment, setComment] = useState("");
  const { addComment } = useBlogs();

  async function handleSubmit(e) {
    e.preventDefault();
    await addComment({ blogId: id, text: comment.trim() });
    setComment("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <Stack direction="row" spacing={1}>
        <TextField
          variant="outlined"
          size="small"
          placeholder="add a comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          slotProps={{ htmlInput: { "aria-label": "Comment" } }}
        />
        <Button variant="contained" type="submit">
          Add Comment
        </Button>
      </Stack>
    </form>
  );
}

export default CommentForm;
