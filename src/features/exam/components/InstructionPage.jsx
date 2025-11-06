import React from "react";
import { useNavigate } from "react-router-dom";

const InstructionPage = () => {
  const navigate = useNavigate();

  const handleStartTest = () => {
    navigate("/countdown");
  };

  const handleLogout = () => {
    navigate("/");
  };

  const steps = [
    {
      id: 1,
      img: "/public/icons/1.png",
      title: "Tahap Pertama",
      subtitle: "Perhatikan Gambar Wajah",
      desc: "Anda akan diperlihatkan serangkaian gambar wajah dengan ekspresi netral",
    },
    {
      id: 2,
      img: "/public/icons/2.png",
      title: "Tahap Kedua",
      subtitle: "Identifikasi Nama Buah",
      desc: "Sebutkan nama buah yang ditampilkan pada layar",
    },
    {
      id: 3,
      img: "/public/icons/3.png",
      title: "Tahap Ketiga",
      subtitle: "Klik Sesuai Urutan",
      desc: "Pilih gambar sesuai urutan yang telah Anda lihat di tahap pertama",
    },
  ];

  return (
    <div
      className="min-h-screen font-jakarta flex flex-col items-center py-12 px-6"
      style={{ backgroundImage: "url('/Bg.png')", backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div className="w-full flex justify-between items-center max-w-6xl mb-8">
        <div className="flex items-center gap-2">
          <img src="/public/icons/Logo.png" alt="logo" className="w-10 h-10" />
          <h1 className="font-righteous text-[#354FB0] font-bold text-4xl">SWMT</h1>
        </div>

        <div className="bg-white rounded-lg shadow-md p-2 flex items-center gap-3">
          <button className="flex items-center justify-center w-10 h-10 bg-[#E7E7E77D] rounded-lg shadow hover:scale-105 transition">
            <img src="/public/icons/volume.png" alt="sound" className="w-5 h-5" />
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 h-10 rounded-lg shadow text-black text-lg font-bold bg-[#E7E7E77D] hover:scale-105 transition"
          >
            Logout
            <img src="/icons/logout.png" alt="logout" className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="w-full max-w-6xl bg-white/30 backdrop-blur-[56px] bg-opacity-80 rounded-3xl shadow-xl p-10 text-center">
        <div className="flex justify-center mb-8">
          <img
            src="/public/icons/Logo.png"
            alt="logo utama"
            className="w-32 h-32 object-contain"
          />
        </div>

        <div className="flex flex-col items-center">
          <h1 className="text-6xl font-bold text-[#0A0D14] font-righteous mt-2">
            Spatial Working Memory Test
          </h1>
          <p className="text-[#3D3D3D] text-lg mt-6">
            Dengan mengingat wajah dengan ekspresi netral dan menyelesaikan tahapan berikut
          </p>
        </div>

        <div className="mt-12 text-left mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-[#151E3F14] p-2 rounded-full flex items-center justify-center">
              <img src="/public/icons/Icon5.png" alt="cara bermain" className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-semibold text-[#151E3F]">Cara Bermain:</h2>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-16 mb-12">
          {steps.map((step) => (
            <div
              key={step.id}
              className="relative bg-white rounded-2xl shadow-md p-6 w-64 flex flex-col items-center text-center"
            >
              <div className="absolute -top-3 -left-3 w-10 h-10 bg-white text-black rounded-full flex items-center justify-center font-bold text-lg shadow-md">
                {step.id}
              </div>
              <div className="w-32 h-32 mb-3 mt-3 flex items-center justify-center overflow-hidden rounded-lg">
                <img src={step.img} alt={step.title} className="w-full h-full object-contain" />
              </div>
              <h3 className="font-bold text-[#151E3F] text-xl">{step.title}</h3>
              <h4 className="font-semibold text-[#151E3F] mb-2 text-base">{step.subtitle}</h4>
              <p className="text-sm text-gray-600">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-[#FFF3F3] border border-[#C00508] rounded-2xl p-6 max-w-4xl mx-auto text-left mb-10">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <img
              src="/public/icons/warning.png"
              alt="warning icon"
              className="w-12 h-12 object-contain"
            />
              <h3 className="text-black font-bold text-3xl">Penting Untuk Diketahui:</h3>
            </div>
          </div>

          <ul className="list-disc ml-18 text-black leading-relaxed">
            <li>Perhatikan urutan kemunculan gambar wajah dengan seksam.</li>
            <li>Ingat nama buah yang ditampilkan sebagai penanda</li>
            <li>Klik gambar sesuai urutan yang <b>SAMA</b> persis seperti yang ditampilkan</li>
            <li>Konsentrasi penuh adalah kunci untuk mendapatkan skor tinggi</li>
          </ul>
        </div>

        <div className="flex justify-center mt-8">
          <button
            onClick={handleStartTest}
            className="bg-[#0087C6] text-white text-xl font-extrabold w-11/12 max-w-4xl h-12 rounded-xl"
          >
            Mulai Test
          </button>
        </div>
      </div>
    </div>
  );
};

export default InstructionPage;
