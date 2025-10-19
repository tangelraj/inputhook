// src/Form.jsx
import React from "react";
import useInput from "./hooks/useInput";

export default function Form() {
  const name = useInput("");
  const email = useInput("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Name: ${name.value}\nEmail: ${email.value}`);
    name.reset();
    email.reset();
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-md w-96 space-y-5"
      >
        <h2 className="text-2xl font-semibold text-center text-gray-700">
          User Form
        </h2>

        <div>
          <label className="block text-gray-600 mb-1">Name</label>
          <input
            type="text"
            {...name}
            placeholder="Enter your name"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-gray-600 mb-1">Email</label>
          <input
            type="email"
            {...email}
            placeholder="Enter your email"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-2 rounded-lg transition duration-200"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
