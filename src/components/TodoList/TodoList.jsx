import axios from "axios";
import { useEffect, useState } from "react";
import Todo from "../Todo/Todo";
import CreateTodo from "../CreateTodo/CreateTodo";

export const API_ENDPOINT = "https://dummyjson.com/posts";

export const TodoList = () => {
  const [posts, setPosts] = useState([]);

  const getAllTodos = async () => {
    try {
      const res = await axios.get(API_ENDPOINT);
      setPosts(res.data.posts);
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    getAllTodos();
  }, []);

  const addTodo = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  return (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      <h2>TodoList</h2>

      <CreateTodo onCreate={addTodo} />

      {posts.map((post) => (
        <Todo key={post.id} post={post} />
      ))}
    </div>
  );
};

export default TodoList;
