import React from "react";

const Input = ({ label, type = "text", value, onChange, error }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full p-2 border rounded-lg outline-none transition focus:ring-2 
        ${
          error
            ? "border-red-400 focus:ring-red-200"
            : "border-slate-300 focus:ring-indigo-200 focus:border-indigo-500"
        }`}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};

export default Input;
