"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import ContactForm from "../components/ContactForm";
import ContactList from "../components/ContactList";


export default function Home() {
  const [contacts, setContacts] = useState([]);

  // Load contacts on mount
  useEffect(() => {
    fetchContacts();
  }, [contacts.length]);

  const fetchContacts = async () => {
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/contacts`);
      // console.log(res.data);
      const data = res.data;
      setContacts(data.contacts);
    } catch (err) {
      toast.error("Failed to fetch contacts");
    }
  };

  const handleAddContact = async (newContact) => {
    try {
      // Optimistic update (optional, but good for UX) or wait for server
      const res = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/contacts`, newContact);
      setContacts((prevContacts) => [
      res.data, 
      ...(Array.isArray(prevContacts) ? prevContacts : [])
    ]);
      toast.success("Contact added successfully! 🚀");
    } catch (err) {
      toast.error("Error saving contact.");
      console.error(err);
    }
  };

  const handleDeleteContact = async (id) => {
    // Confirm before delete
    if (!confirm("Are you sure you want to delete this contact?")) return;

    try {
      await axios.delete(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/contacts/${id}`);
      setContacts(contacts.filter((c) => c._id !== id));
      toast.info("Contact deleted.");
    } catch (err) {
      toast.error("Could not delete contact.");
    }
  };

  return (
    <main className="min-h-screen p-4 md:p-12 max-w-7xl mx-auto">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-indigo-900 tracking-tight">
          <span className="text-indigo-600">Contacts</span> Manager
        </h1>
        <p className="text-slate-500 mt-2">Manage your connections with style.</p>
      </header>

      <div className="grid lg:grid-cols-12 gap-8 items-start">

        <div className="lg:col-span-5 sticky top-8">
          <ContactForm onAddContact={handleAddContact} />
        </div>


        <div className="lg:col-span-7">
          <ContactList contacts={contacts} onDelete={handleDeleteContact} />
        </div>
      </div>
    </main>
  );
}