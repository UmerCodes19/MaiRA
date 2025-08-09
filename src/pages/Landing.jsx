import { useNavigate } from "react-router-dom";

export default function Landing({ openSettings, openTools }) {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 text-white">
      <h1 className="text-4xl font-bold">Welcome to MaiRA</h1>
      <p className="text-lg">Your AI companion is waiting...</p>
      <div className="flex gap-3">
        <button
          onClick={() => navigate("/chat")}
          className="px-4 py-2 bg-blue-500 rounded-lg"
        >
          Start Chat
        </button>
        <button
          onClick={openSettings}
          className="px-4 py-2 bg-gray-700 rounded-lg"
        >
          Settings
        </button>
        <button
          onClick={openTools}
          className="px-4 py-2 bg-gray-700 rounded-lg"
        >
          Tools
        </button>
      </div>
    </div>
  );
}
