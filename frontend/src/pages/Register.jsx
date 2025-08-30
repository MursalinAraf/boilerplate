import React from 'react';
import { Form, Input, Button, message } from 'antd';
import { useRegisterMutation } from '../features/auth/authApi';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [register, { isLoading }] = useRegisterMutation();
  const navigate = useNavigate();

  const onFinish = async (values) => {
    try {
      await register(values).unwrap();
      message.success('Registration successful');
      navigate('/login');
    } catch (err) {
      message.error(err.data?.error || 'Registration failed');
    }
  };

  return (
    <Form
      name="register"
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
          Register
        </Button>
      </Form.Item>
    </Form>
  );
}
