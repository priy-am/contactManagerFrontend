"use client";
import { useState } from "react";
import { FaTrash, FaSortAlphaDown, FaSortNumericDown } from "react-icons/fa";

export default function ContactList({ contacts = [], onDelete }) {
  const [sortBy, setSortBy] = useState("newest");

  const safeContacts = Array.isArray(contacts) ? contacts : [];

  const sortedContacts = [...safeContacts].sort((a, b) => {
    if (sortBy === "name") return a.name.localeCompare(b.name);
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200 h-full">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-slate-800">Directory ({contacts.length})</h2>
        
        {/* Sorting Controls */}
        <div className="flex gap-2 text-sm">
          <button 
            onClick={() => setSortBy("newest")}
            className={`flex items-center gap-1 px-3 py-1 rounded-full border transition ${sortBy === 'newest' ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'text-slate-500'}`}
          >
            <FaSortNumericDown /> Newest
          </button>
          <button 
            onClick={() => setSortBy("name")}
            className={`flex items-center gap-1 px-3 py-1 rounded-full border transition ${sortBy === 'name' ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'text-slate-500'}`}
          >
            <FaSortAlphaDown /> Name
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-slate-500 text-sm border-b border-slate-100">
              <th className="pb-3 font-semibold">Name</th>
              <th className="pb-3 font-semibold">Contact Info</th>
              <th className="pb-3 font-semibold">Message</th>
              <th className="pb-3 font-semibold text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {sortedContacts.map((contact) => (
              <tr key={contact._id} className="group hover:bg-indigo-50/30 transition">
                <td className="py-4 align-top">
                  <div className="font-medium text-slate-900">{contact.name}</div>
                  <div className="text-xs text-slate-400 mt-1 truncate max-w-[150px]">
                    {contact.message}
                  </div>
                </td>
                <td className="py-4 align-top">
                  <div className="text-sm text-slate-600">{contact.email}</div>
                  <div className="text-sm text-slate-500">{contact.phone}</div>
                </td>
                <td className="py-4 align-top">
                  <div className="text-sm text-slate-600">{contact.message || "No message"}</div>
                </td>
                <td className="py-4 align-top text-center">
                  <button
                    onClick={() => onDelete(contact._id)}
                    className="text-slate-300  hover:text-red-500 transition p-2 rounded-full hover:bg-red-50"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
            {contacts.length === 0 && (
              <tr>
                <td colSpan="3" className="text-center py-8 text-slate-400">
                  No contacts found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}