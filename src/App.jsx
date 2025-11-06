import { Routes, Route, Navigate } from "react-router-dom";
import RegisterForm from "./features/register/components/RegisterForm";
import FirstPage from "./features/landing/components/FirstPage"
import InstructionPage from "./features/exam/components/InstructionPage";
import CountdownPage from "./features/exam/components/CountdownPage";
import MemoryTest from "./features/exam/components/MemoryTest";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/firstpage" replace />} />
      <Route path="/firstpage" element={<FirstPage />} />
      <Route path="/register" element={<RegisterForm />} />
      <Route path="/instruction" element={<InstructionPage />} />
      <Route path="/countdown" element={<CountdownPage />} />
      <Route path="/question" element={<MemoryTest />} />
    </Routes>
  );
}

export default App;
