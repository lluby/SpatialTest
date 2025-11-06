import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const FirstPage = () => {
  const navigate = useNavigate();
  const [isClicked, setIsClicked] = useState(false);

  const handleStart = () => {
    setIsClicked(true);
    setTimeout(() => {
      navigate("/register");
    }, 1000);
  };

  return (
    <div
      className="relative flex flex-col items-center justify-center min-h-screen bg-cover bg-center text-center px-4"
      style={{ backgroundImage: "url('/public/Bg.png')" }}
    >
      <img
        src="/public/icons/plus.png"
        alt="Plus Left"
        className="absolute left-[30%] top-[12%] w-6 h-6 animate-spin [animation-duration:6s]"
      />

      <img
        src="/public/icons/plus.png"
        alt="Plus Right"
        className="absolute right-[30%] top-[12%] w-6 h-6 animate-spin [animation-duration:6s]"
      />

      <div className="w-63 h-60 rounded-full flex items-center justify-center mb-6 mt-12">
        <img
          src="/icons/Logo.png"
          alt="Logo"
          className="w-full h-full object-contain"
        />
      </div>

      <h2 className="font-righteous text-4xl text-black mb-3">TUP X UMP</h2>
      <h1 className="font-righteous text-6xl md:text-7xl text-black mb-4 leading-tight">
        Spatial Working Memory Test
      </h1>

      <p className="font-jakarta text-[#3D3D3D] mb-10 text-xl">
        Tingkatkan dan ukur kemampuan memori kerja spasial Anda melalui
        pengalaman tes interaktif yang menarik
      </p>

      <button
        onClick={handleStart}
        className={`flex items-center justify-center gap-2 bg-[#0087C6] text-white px-8 py-3 rounded-2xl transition mb-12 text-2xl font-jakarta ${
          isClicked ? "opacity-70 cursor-wait" : "hover:bg-[#0087C6]"
        }`}
        disabled={isClicked}
      >
        <span className="flex items-center gap-2">
          {isClicked ? "Memulai..." : "Ikuti Tes Memori"}
          {!isClicked && (
            <img
              src="/public/icons/Arrow.png"
              alt="Arrow"
              className="w-5 h-5 inline-block align-middle translate-y-px"
            />
          )}
        </span>
      </button>

      <img
        src="/public/icons/plus.png"
        alt="Plus Above Card"
        className="absolute top-[60%] left-[24%] w-8 h-8 animate-spin [animation-duration:6s]"
      />

      <div className="flex flex-wrap justify-center gap-8 mb-12 relative">
        {[
          {
            src: "/public/icons/icon1.png",
            title: "Cepat dan Interaktif",
            desc: "Tes dirancang untuk menguji refleks dan memori Anda secara real-time",
          },
          {
            src: "/public/icons/icon2.png",
            title: "Waktu Terukur",
            desc: "Antarmuka yang sederhana dan ramah pengguna",
          },
          {
            src: "/public/icons/icon3.png",
            title: "Hasil Akurat",
            desc: "Hasil Anda akan tersimpan dengan baik di sistem kami",
          },
        ].map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md p-6 w-70 flex flex-col items-center text-center"
          >
            <img
              src={item.src}
              alt={`Icon ${index + 1}`}
              className="w-12 h-12 mb-3 object-contain"
            />
            <h3 className="font-jakarta text-xl font-bold text-gray-800 mb-2">
              {item.title}
            </h3>
            <p className="font-inter text-sm text-[#3D3D3D]">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-[#F5F5F5A3] rounded-2xl shadow-md p-6 w-full max-w-6xl text-left">
        {[
          "Tes ini dirancang khusus untuk siswa sekolah menengah hingga menengah atas untuk mengukur dan melatih kemampuan memori kerja spasial",
        ].map((text, index) => (
          <div key={index} className="flex items-center gap-3">
            <img src="/public/icons/icon4.png" alt="Check" className="w-6 h-6" />
            <p className="font-jakarta text-[#3D3D3D]">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FirstPage;
