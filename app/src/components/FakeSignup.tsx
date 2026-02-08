import { useState } from "react";

export function FakeSignup({ onDone }: { onDone: () => void }) {
  const [name, setName] = useState("");

  const submit = () => {
    localStorage.setItem("student_name", name);
    onDone();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-sm">
        <h2 className="text-xl font-bold mb-4">Welcome to EduMate</h2>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Student name"
          className="w-full border px-3 py-2 rounded mb-4"
        />

        <button
          onClick={submit}
          disabled={!name}
          className="w-full bg-blue-500 text-white py-2 rounded disabled:opacity-50"
        >
          Continue
        </button>
      </div>
    </div>
  );
}