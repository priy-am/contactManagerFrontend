"use client";
import { useState, useEffect } from "react";
import Input from "./Input";

export default function ContactForm({ onAddContact }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [isFormValid, setIsFormValid] = useState(false);

  // Real-time Validation
  useEffect(() => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Invalid email";

    setErrors(newErrors);

    // Check if form is valid (no errors & required fields filled)
    const isValid =
      Object.keys(newErrors).length === 0 &&
      formData.name &&
      formData.phone &&
      formData.email;
    setIsFormValid(isValid);
  }, [formData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) {
      onAddContact(formData);
      setFormData({ name: "", email: "", phone: "", message: "" }); // Reset form
    }
  };

  return (
    <div className="bg-white text-black p-6 rounded-xl shadow-md border border-slate-200">
      <h2 className="text-xl font-bold mb-4 text-indigo-700">
        Add New Contact
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name"
          value={formData.name}
          onChange={(v) => setFormData({ ...formData, name: v })}
          error={errors.name}
        />
        <Input
          label="Email Address"
          type="email"
          value={formData.email}
          onChange={(v) => setFormData({ ...formData, email: v })}
          error={errors.email}
        />
        <Input
          label="Phone Number"
          value={formData.phone}
          onChange={(v) => setFormData({ ...formData, phone: v })}
          error={errors.phone}
        />

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Message
          </label>
          <textarea
            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition"
            rows="3"
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
          />
        </div>

        <button
          disabled={!isFormValid}
          className={`w-full py-2.5 rounded-lg font-semibold text-white transition-all
            ${
              isFormValid
                ? "bg-indigo-600 hover:bg-indigo-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                : "bg-slate-300 cursor-not-allowed"
            }`}
        >
          Submit Contact
        </button>
      </form>
    </div>
  );
}



