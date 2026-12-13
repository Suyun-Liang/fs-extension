import BlogList from "../components/BlogList";
import { Stack, Typography } from "@mui/material";

function Blogs() {
  return (
    <>
      <Stack spacing={1.5}>
        <Typography variant="h4">Blogs</Typography>
        <BlogList />
      </Stack>
    </>
  );
}

export default Blogs;
