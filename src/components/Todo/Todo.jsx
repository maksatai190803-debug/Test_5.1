import { Card } from "antd";

export const Todo = ({ post }) => {
  return (
    <Card title={post.title} style={{ marginBottom: 10 }}>
      <p>{post.body}</p>
    </Card>
  );
};

export default Todo;
