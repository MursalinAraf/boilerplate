import React from 'react';
import { Form, Input, Button, message } from 'antd';
import { useLoginMutation } from '../features/auth/authApi';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [login, { isLoading }] = useLoginMutation();
  const navigate = useNavigate();

  const onFinish = async (values) => {
    try {
      const res = await login(values).unwrap();
      localStorage.setItem('token', res.token);
      message.success('Login successful');
      navigate('/');
    } catch (err) {
      message.error(err.data?.error || 'Login failed');
    }
  };

  return (
    <Form
      name="login"
      onFinish={onFinish}
      style={{ maxWidth: 400, margin: '50px auto' }}
    >
      <Form.Item
        name="email"
        rules={[{ required: true, message: 'Please input your email!' }]}
      >
        <Input placeholder="Email" />
      </Form.Item>

      <Form.Item
        name="password"
        rules={[{ required: true, message: 'Please input your password!' }]}
      >
        <Input.Password placeholder="Password" />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" loading={isLoading}>
          Login
        </Button>
      </Form.Item>
    </Form>
  );
}
