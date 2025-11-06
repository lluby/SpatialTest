import React from "react";
import { Form, Input, Button, notification } from "antd";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const navigate = useNavigate();

  const handleLogin = (values) => {
    console.log("Data login:", values);

    notification.success({
      message: "Login Berhasil!",
      description: "Selamat datang!",
      placement: "topRight",
      duration: 2,
    });

    setTimeout(() => {
      navigate("/petunjuk");
    }, 500);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-2xl">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

        <Form layout="vertical" onFinish={handleLogin} autoComplete="off">
          <Form.Item
            name="username"
            label="Username"
            rules={[{ required: true, message: "Username wajib diisi!" }]}
          >
            <Input placeholder="Masukkan username" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true, message: "Password wajib diisi!" }]}
          >
            <Input.Password placeholder="Masukkan password" />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white rounded-xl py-3 font-semibold"
            >
              LOGIN
            </Button>
          </Form.Item>
        </Form>

        <p className="text-center mt-4 text-gray-500">
          Belum punya akun?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-blue-500 font-semibold cursor-pointer hover:underline"
          >
            Register di sini
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
