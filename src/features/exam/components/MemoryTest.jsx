import React, { useState, useEffect } from "react";

const MemoryTest = () => {
  const totalParts = 15;
  const [currentPart, setCurrentPart] = useState(1);
  const [step, setStep] = useState(1);
  const [selectedFruit, setSelectedFruit] = useState(null);
  const [selectedFinal, setSelectedFinal] = useState([]);
  const [facesShown, setFacesShown] = useState([]);
  const [feedback, setFeedback] = useState("");
  const [finalImages, setFinalImages] = useState([]);
  const [shuffledFruits, setShuffledFruits] = useState([]);
  const [facesPerPart, setFacesPerPart] = useState([]);
  const [isCorrect, setIsCorrect] = useState(null);
  const [finalOrder, setFinalOrder] = useState([]);

  const faces = Array.from({ length: 30 }, (_, i) => `/faces/orang${i + 1}.jpg`);

  const fruitsPerPart = [
    [["LEMON", "APEL"], ["NANGKA", "DURIAN"]],
    [["MANGGIS", "JERUK"], ["PEPAYA", "KIWI"]],
    [["MANGGA", "LECI"], ["PERSIK", "PEAR"]],
    [["CERI", "ANGGUR"], ["SAWO", "STRAWBERRY"]],
    [["SIRSAK", "PEPAYA"], ["BELIMBING", "RAMBUTAN"]],
    [["NANAS", "SEMANGKA"], ["KELAPA", "SIRSAK"]],
    [["BLACKBERRY", "DELIMA"], ["ALPUKAT", "PISANG"]],
    [["SEMANGKA", "NAGA"], ["KELENGKENG", "MELON"]],
    [["KURMA", "MANGGIS"], ["KELENGKENG", "DURIAN"]],
    [["JERUK", "LEMON"], ["STRAWBERRY", "NANGKA"]],
    [["MELON", "RAMBUTAN"], ["APEL", "PEAR"]],
    [["ANGGUR", "BELIMBING"], ["PERSIK", "MANGGA"]],
    [["LECI", "BLACKBERRY"], ["KIWI", "SAWO"]],
    [["NAGA", "DELIMA"], ["NANAS", "CERI"]],
    [["KELAPA", "ALPUKAT"], ["KURMA", "PISANG"]],
  ];

  const shuffleArray = (array) => {
    let arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  // Start: hapus localStorage → acak → simpan → tampilkan
  useEffect(() => {
    localStorage.removeItem("memoryTestKey");
    let selectedFaces = [];
    let availableFaces = [...faces];
    for (let i = 0; i < totalParts; i++) {
      const pick = shuffleArray(availableFaces).slice(0, 2);
      selectedFaces.push(pick);
      availableFaces = availableFaces.filter((f) => !pick.includes(f));
    }

    const answerKey = selectedFaces.map((faces, index) => ({
      id: index + 1,
      faces,
      fruits: fruitsPerPart[index],
    }));

    localStorage.setItem("memoryTestKey", JSON.stringify(answerKey));
    setFacesPerPart(selectedFaces);
  }, []);

  useEffect(() => {
    if (!facesPerPart.length) return;
    const key = JSON.parse(localStorage.getItem("memoryTestKey") || "[]");
    const current = key[currentPart - 1] || { faces: [], fruits: [] };

    if (step === 2) setShuffledFruits(shuffleArray(current.fruits[0]));
    else if (step === 4) setShuffledFruits(shuffleArray(current.fruits[1]));
  }, [step, currentPart, facesPerPart]);

  const handleNextFace = () => setStep(step + 1);

  const handleFruitChoice = (choice) => {
    const key = JSON.parse(localStorage.getItem("memoryTestKey") || "[]");
    const current = key[currentPart - 1] || { faces: [], fruits: [] };

    const correctFruit =
      step === 2 ? current.fruits[0][0] : current.fruits[1][0];

    const correct = choice === correctFruit;

    setSelectedFruit(choice);
    setIsCorrect(correct);
    setFeedback(
      correct
        ? "Kamu hebat, jawabanmu benar"
        : "Yah, kali ini jawabanmu kurang tepat"
    );

    setTimeout(() => {
      const currentFaces = current.faces;
      setFacesShown((prev) => [...prev, ...currentFaces]);
      setSelectedFruit(null);
      setFeedback("");
      setIsCorrect(null);

      if (step === 4 && finalImages.length === 0) {
        const usedFaces = facesShown.filter((f) => !currentFaces.includes(f));
        const oneUsedFace =
          usedFaces.length > 0 ? shuffleArray(usedFaces).slice(0, 1) : [];
        const needed = 6 - currentFaces.length - oneUsedFace.length;
        const otherFaces = shuffleArray(
          faces.filter(
            (f) => !currentFaces.includes(f) && !oneUsedFace.includes(f)
          )
        ).slice(0, needed);

        const finalSet = shuffleArray([
          ...currentFaces,
          ...oneUsedFace,
          ...otherFaces,
        ]);
        setFinalImages(finalSet);
        setFinalOrder(currentFaces);
      }

      setStep(step + 1);
    }, 1000);
  };

  const handleFinalChoice = (img) => {
    let updated = [...selectedFinal];
    if (updated.includes(img)) updated = updated.filter((i) => i !== img);
    else if (updated.length < 2) updated.push(img);
    setSelectedFinal(updated);
  };

  const submitFinal = () => {
    const correct =
      selectedFinal.length === 2 &&
      selectedFinal[0] === finalOrder[0] &&
      selectedFinal[1] === finalOrder[1];

    setFeedback(correct ? "Benar! Urutan wajah sudah sesuai" : "Salah! Urutan wajah belum sesuai");

    const savedAnswers = JSON.parse(localStorage.getItem("memoryTestAnswers") || "[]");
    savedAnswers.push({
      part: currentPart,
      faces: finalOrder,
      userSelection: selectedFinal,
      isCorrect: selectedFinal.join() === finalOrder.join(),
    });
    localStorage.setItem("memoryTestAnswers", JSON.stringify(savedAnswers));

    setTimeout(() => {
      if (currentPart < totalParts) {
        setCurrentPart(currentPart + 1);
        setStep(1);
        setSelectedFinal([]);
        setFinalImages([]);
        setFinalOrder([]);
        setFeedback("");
      } else {
        setStep(0);
        localStorage.removeItem("memoryTestKey");
      }
    }, 1500);
  };

  if (!facesPerPart.length) return null;
  const memoryKey = JSON.parse(localStorage.getItem("memoryTestKey") || "[]");
  const currentKey = memoryKey[currentPart - 1] || { faces: [], fruits: [] };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen font-jakarta bg-cover bg-center bg-[url('/Bg.png')]">
      <div className="w-full max-w-5xl bg-white/30 backdrop-blur-[56px] rounded-2xl shadow-xl p-6 text-center">
        {step !== 0 && (
          <>
            <div className="flex justify-start mb-4">
              <div className="bg-gray-100 rounded-full px-3 py-1 flex items-center gap-2 text-gray-700 text-sm font-medium">
                <span className="inline-block w-3 h-3 rounded-full bg-[#151E3F]"></span>
                Bagian {currentPart} dari {totalParts}
              </div>
            </div>
            <div className="w-full h-2 bg-gray-200 rounded-full mb-6">
              <div
                className="h-2 bg-[#0087C6] rounded-full transition-all duration-500"
                style={{ width: `${(currentPart / totalParts) * 100}%` }}
              ></div>
            </div>
          </>
        )}

        {(step >= 1 && step <= 4) && (
          <div className="bg-white rounded-2xl shadow-lg p-4 flex flex-col items-center gap-4 max-w-md mx-auto">
            {(step === 1 || step === 3) && (
              <>
                <p className="text-gray-700 text-md font-medium">Ingat wajah dibawah ini!</p>
                <img
                  src={currentKey.faces[step === 3 ? 1 : 0]}
                  alt={`Face ${currentPart}-${step}`}
                  className="mx-auto"
                />
                <button
                  onClick={handleNextFace}
                  className="bg-[#0087C6] hover:bg-[#0071A7] text-white font-semibold px-6 py-4 rounded-xl shadow transition-all duration-200"
                >
                  Lanjut
                </button>
              </>
            )}

            {(step === 2 || step === 4) && (
              <>
                <p className="text-gray-700 text-md font-medium">Buah apa ini?</p>
                <img
                  src={`/fruits/${
                    (
                      step === 2
                        ? currentKey.fruits[0][0]
                        : currentKey.fruits[1][0]
                    ).toLowerCase()
                  }.png`}
                  alt="fruit"
                  className="mx-auto"
                />
                <div className="flex justify-center gap-2 flex-wrap mt-2">
                  {shuffledFruits.map((fruit) => (
                    <button
                      key={fruit}
                      onClick={() => handleFruitChoice(fruit)}
                      disabled={selectedFruit !== null}
                      className={`px-4 py-4 rounded-xl font-semibold text-white text-sm transition-all duration-200 ${
                        selectedFruit === fruit
                          ? isCorrect === null
                            ? "bg-gray-400"
                            : isCorrect
                            ? "bg-green-500"
                            : "bg-red-500"
                          : "bg-[#0087C6] hover:bg-[#0071A7]"
                      }`}
                    >
                      {fruit}
                    </button>
                  ))}
                </div>
                {feedback && (
                  <div
                    className={`mt-3 px-4 py-2 rounded-full font-medium text-sm flex items-center justify-center gap-2 ${
                      feedback.includes("benar")
                        ? "bg-green-100 text-green-700 border border-green-400"
                        : "bg-red-100 text-red-600 border border-red-400"
                    }`}
                  >
                    <img
                      src={feedback.includes("benar") ? "/icons/benar.png" : "/icons/salah.png"}
                      alt={feedback.includes("benar") ? "Benar" : "Salah"}
                      className="w-5 h-5"
                    />
                    {feedback}
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {step === 5 && (
          <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center w-full max-w-3xl mx-auto">
            <h2 className="text-lg font-bold text-gray-800 mb-4">
              Klik wajah sesuai urutan yang tadi ditampilkan! ({selectedFinal.length}/2)
            </h2>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 w-full mb-6 relative">
              <p className="absolute top-2 left-23 transform -translate-x-1/2 border border-[#9BCAFF] rounded-md px-2 py-1 bg-[#9BCAFF] text-xs font-semibold text-[#222221]">
                Urutan yang dipilih
              </p>
              <div className="flex gap-3 items-center min-h-20">
                {selectedFinal.length > 0 ? (
                  selectedFinal.map((img, i) => (
                    <div key={i} className="relative mt-4">
                      <img src={img} alt={`selected-${i}`} className="w-16 h-20 object-cover rounded-lg border" />
                      <button
                        onClick={() => setSelectedFinal(selectedFinal.filter(item => item !== img))}
                        className="absolute -top-2 -right-2 w-4 h-4"
                      >
                        <img src="/icons/close.png" alt="hapus" className="w-3 h-3 object-contain" />
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-400 text-sm">Belum ada wajah dipilih</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 mb-6">
              {finalImages.map((img, i) => {
                const selectedIndex = selectedFinal.indexOf(img);
                const isSelected = selectedIndex !== -1;
                return (
                  <div
                    key={i}
                    onClick={() => handleFinalChoice(img)}
                    className={`relative w-28 h-36 rounded-xl overflow-hidden cursor-pointer shadow-md transition ${
                      isSelected ? "ring-4 ring-[#0087C6]" : "hover:scale-105"
                    }`}
                  >
                    <img src={img} alt={`final-${i}`} className="w-full h-full object-cover" />
                    {isSelected && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span className="text-white text-3xl font-bold">{selectedIndex + 1}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              onClick={submitFinal}
              disabled={selectedFinal.length !== 2}
              className="bg-[#0087C6] hover:bg-[#0071A7] text-white font-semibold px-8 py-4 rounded-xl shadow transition-all duration-200 disabled:opacity-50"
            >
              Submit
            </button>

            {feedback && (
              <div
                className={`mt-4 px-6 py-2 rounded-full font-medium text-sm flex items-center justify-center gap-2 ${
                  feedback.includes("Benar")
                    ? "bg-green-100 text-green-700 border border-green-400"
                    : "bg-red-100 text-red-600 border border-red-400"
                }`}
              >
                <img
                  src={feedback.includes("Benar") ? "/icons/benar.png" : "/icons/salah.png"}
                  alt={feedback.includes("Benar") ? "Benar" : "Salah"}
                  className="w-5 h-5"
                />
                {feedback}
              </div>
            )}
          </div>
        )}

        {step === 0 && (
          <h2 className="text-lg font-bold text-black">
            Tes sudah selesai! Terima kasih
          </h2>
        )}
      </div>
    </div>
  );
};

export default MemoryTest;
