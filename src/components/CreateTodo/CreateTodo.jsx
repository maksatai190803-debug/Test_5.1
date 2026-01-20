import { Button, Form, Input, message } from "antd";
import axios from "axios";
import { API_ENDPOINT } from "../TodoList/TodoList";

export const CreateTodo = ({ onCreate }) => {
  const [form] = Form.useForm();

  const create = async (values) => {
    try {
      const body = {
        title: values.title,
        body: values.body,
        userId: 5,
      };

      const res = await axios.post(API_ENDPOINT + "/add", body);

      message.success("Пост создан");
      onCreate(res.data);

      form.resetFields();
    } catch (e) {
      console.log(e);
      message.error("Ошибка");
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={create}
      style={{ marginBottom: 20 }}
    >
      <Form.Item
        label="Заголовок"
        name="title"
        rules={[{ required: true, message: "Введите заголовок" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        label="Текст"
        name="body"
        rules={[{ required: true, message: "Введите текст" }]}
      >
        <Input.TextArea rows={4} />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit">
          Добавить 
        </Button>
      </Form.Item>
    </Form>
  );
};

export default CreateTodo;
