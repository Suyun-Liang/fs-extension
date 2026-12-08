import { Link } from "react-router-dom";
import useBlogs from "../hooks/useBlogs";
function Blogs() {
  const { blogs, isPending, isError } = useBlogs();

  if (isPending) return <p>loading...</p>;
  if (isError) return <p>Failed to load blogs.</p>;
  return (
    <ul>
      {blogs.map((blog) => (
        <li key={blog.id}>
          <Link to={`/blogs/${blog.id}`}>{blog.title}</Link>
        </li>
      ))}
    </ul>
  );
}

export default Blogs;
