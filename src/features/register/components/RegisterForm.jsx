import React from "react";
import { Form, Input, Button, notification, DatePicker } from "antd";
import { useNavigate } from "react-router-dom";

const { TextArea } = Input;

const RegisterForm = () => {
  const navigate = useNavigate();

  const handleSubmit = (values) => {
    console.log("Data register:", values);

    notification.success({
      message: "Registrasi Berhasil!",
      description: "Akun kamu sudah dibuat, terima kasih",
      placement: "topRight",
      duration: 1,
    });

    setTimeout(() => {
      navigate("/instruction");
    }, 300);
  };

  return (
    <div
      className="flex justify-center items-center min-h-screen bg-cover bg-center font-jakarta"
      style={{ backgroundImage: "url('/Bg.png')" }}
    >
      <div className="w-11/12 max-w-md bg-white/90 p-8 rounded-2xl shadow-2xl backdrop-blur-sm">
        <h2 className="text-4xl font-bold text-center text-[#151E3F]">
          Register
        </h2>

        <p className="text-center text-[#0A0D14] mb-6 mt-4 text-2xl">
          Spatial Working Memory Test
        </p>

        <Form layout="vertical" onFinish={handleSubmit} autoComplete="off">
          <Form.Item
            name="school"
            label={
              <div className="flex items-center gap-2 text-base font-semibold text-black mt-4">
                <img src="/public/icons/building.png" alt="school" className="w-5 h-5" />
                <span>Asal Sekolah</span>
              </div>
            }
            rules={[{ required: true, message: "Asal sekolah wajib diisi!" }]}
          >
            <Input
              placeholder="Masukkan nama sekolah"
              className="rounded-full"
            />
          </Form.Item>

          <Form.Item
            name="class"
            label={
              <div className="flex items-center gap-2 text-base font-semibold text-black">
                <img src="/public/icons/briefcase.png" alt="class" className="w-5 h-5" />
                <span>Kelas</span>
              </div>
            }
            rules={[{ required: true, message: "Kelas wajib diisi!" }]}
          >
            <Input
              placeholder="Masukkan kelas"
              className="rounded-full"
            />
          </Form.Item>

          <Form.Item
            name="name"
            label={
              <div className="flex items-center gap-2 text-base font-semibold text-black">
                <img src="/public/icons/frame.png" alt="user" className="w-5 h-5" />
                <span>Nama Lengkap</span>
              </div>
            }
            rules={[{ required: true, message: "Nama wajib diisi!" }]}
          >
            <Input
              placeholder="Masukkan nama kamu"
              className="rounded-full"
            />
          </Form.Item>

          <Form.Item
            name="birth"
            label={
              <div className="flex items-center gap-2 text-base font-semibold text-black">
                <img src="/public/icons/calendar.png" alt="calendar" className="w-5 h-5" />
                <span>Tanggal Lahir</span>
              </div>
            }
            rules={[{ required: true, message: "Tanggal lahir wajib diisi!" }]}
          >
            <DatePicker
              format="DD-MM-YYYY"
              placeholder="Pilih tanggal lahir"
              className="w-full rounded-full"
            />
          </Form.Item>

          <Form.Item
            name="address"
            label={
              <div className="flex items-center gap-2 text-base font-semibold text-black">
                <img src="/public/icons/home.png" alt="home" className="w-5 h-5" />
                <span>Alamat</span>
              </div>
            }
            rules={[{ required: true, message: "Alamat wajib diisi!" }]}
          >
            <TextArea
              placeholder="Masukkan alamat lengkap"
              rows={3}
              className="rounded-3xl"
              style={{ resize: "none" }}
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              className="w-full rounded-lg font-semibold py-2"
              style={{
                backgroundColor: "#0087C6",
                fontSize: "24px",
                color: "#FAFAFA",
                height: "60px",
              }}
            >
              MASUK
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default RegisterForm;
