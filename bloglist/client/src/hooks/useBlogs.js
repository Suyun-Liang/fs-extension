import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNotificationControls } from "../stores/notificationStore";
import { useNavigate } from "react-router-dom";
import blogService from "../services/blogs";
import { useUser } from "./useContexts";

export default function useBlogs() {
  const user = useUser();
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useNotificationControls();
  const navigate = useNavigate();

  //get blogs
  const result = useQuery({
    queryKey: ["blogs"],
    queryFn: blogService.getAll,
    select: (blogs) =>
      [...blogs].sort((a, b) => b.likes.length - a.likes.length),
  });
  // add a blog
  const createBlogMutation = useMutation({
    mutationFn: blogService.create,
    onSuccess: (newBlog) => {
      queryClient.setQueryData(["blogs"], (oldBlogs = []) => [
        ...oldBlogs,
        newBlog,
      ]);
      showSuccess(`A new blog: ${newBlog.title} by ${newBlog.author} added`);
      navigate("/");
    },
    onError: (error) => {
      console.log(error);
      console.log(error.response);
      showError(error.response?.data?.error || "Create blog failed");
    },
  });

  //toggle like a blog
  const toggleLikeMutation = useMutation({
    mutationFn: (blog) => {
      if (!user) throw new Error("Please log in first");
      const userLikeBlog = blog?.likes?.includes(user.id);
      return !userLikeBlog
        ? blogService.likeBlog(blog.id)
        : blogService.unlikeBlog(blog.id);
    },
    onSuccess: (updatedBlog) => {
      queryClient.setQueryData(["blogs", updatedBlog.id], updatedBlog);
      queryClient.setQueryData(["blogs"], (oldBlogs = []) =>
        oldBlogs.map((blog) =>
          blog.id === updatedBlog.id ? updatedBlog : blog,
        ),
      );
    },
    onError: (error) => {
      console.log(error);
      console.log(error.response);
      showError(error.response?.data?.error || "update Like failed");
    },
  });
  //delete a blog
  const deleteBlogMutation = useMutation({
    mutationFn: blogService.deleteBlog,
    onSuccess: (_, blogId) => {
      queryClient.setQueryData(["blogs"], (oldBlogs = []) =>
        oldBlogs.filter((blog) => blog.id !== blogId),
      );
      navigate("/");
      queryClient.removeQueries({ queryKey: ["blogs", blogId], exact: true });
    },
    onError: (error) => {
      console.log(error.response);
      showError(error.response?.data?.error || "delete blog failed");
    },
  });
  // add a comment
  const addCommentMutation = useMutation({
    mutationFn: ({ blogId, text }) => blogService.addComment(blogId, { text }),
    onSuccess: (updatedBlog) => {
      queryClient.setQueryData(["blogs", updatedBlog.id], updatedBlog);
      queryClient.setQueryData(["blogs"], (oldBlogs = []) =>
        oldBlogs.map((blog) =>
          blog.id === updatedBlog.id ? updatedBlog : blog,
        ),
      );
    },
    onError: (error) => {
      console.log(error);
      console.log(error.response);
      showError(error.response?.data?.error || "Failed to add comment");
    },
  });

  return {
    blogs: result?.data,
    isPending: result.isPending,
    isError: result.isError,
    createBlog: createBlogMutation.mutateAsync,
    deleteBlog: deleteBlogMutation.mutate,
    toggleLike: toggleLikeMutation.mutate,
    addComment: addCommentMutation.mutateAsync,
  };
}
