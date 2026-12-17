"use client";
import React, { useState, useEffect } from "react";
import { CheckCircle } from "lucide-react";

export function BookingForm({ dict, selectedTourTitle = "" }) {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", date: "", guests: "2" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("besmora_user") || "null");
    if (savedUser) setFormData((prev) => ({ ...prev, ...savedUser }));
  }, []);

  const handleChange = (e) => {
    const updated = { ...formData, [e.target.name]: e.target.value };
    setFormData(updated);
    localStorage.setItem("besmora_user", JSON.stringify(updated));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`New VIP Booking - ${selectedTourTitle || "Besmora Tours"}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nWhatsApp: ${formData.phone}\nDate: ${formData.date}\nGuests: ${formData.guests}\nPackage: ${selectedTourTitle}`
    );
    window.open(`mailto:kh5621666@https://gmail.com{subject}&body=${body}`, "_blank");
    setSubmitted(true);
  };

  return (
    <div id="booking-voucher" className="bg-white border-2 border-besmora-gold rounded-2xl p-6 shadow-lg">
      <h3 className="text-xl font-bold text-besmora-pepsi mb-4 border-b-2 border-besmora-gold pb-2">
        {dict.form.title}
      </h3>
      {submitted ? (
        <div className="p-4 bg-besmora-beige rounded-xl border-2 border-besmora-gold text-center space-y-2">
          <CheckCircle className="w-10 h-10 text-green-600 mx-auto" />
          <p className="font-bold text-besmora-pepsi">Voucher Request Ready!</p>
          <p className="text-xs text-slate-600">{dict.form.savedNote}</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder={dict.form.name} className="w-full p-3 rounded-xl border-2 border-besmora-beigeDark focus:border-besmora-pepsi outline-none" />
          <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder={dict.form.email} className="w-full p-3 rounded-xl border-2 border-besmora-beigeDark focus:border-besmora-pepsi outline-none" />
          <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} placeholder={dict.form.phone} className="w-full p-3 rounded-xl border-2 border-besmora-beigeDark focus:border-besmora-pepsi outline-none" />
          <div className="grid grid-cols-2 gap-3">
            <input type="date" name="date" required value={formData.date} onChange={handleChange} className="w-full p-3 rounded-xl border-2 border-besmora-beigeDark focus:border-besmora-pepsi outline-none" />
            <input type="number" name="guests" min="1" value={formData.guests} onChange={handleChange} placeholder={dict.form.guests} className="w-full p-3 rounded-xl border-2 border-besmora-beigeDark focus:border-besmora-pepsi outline-none" />
          </div>
          <button type="submit" className="w-full py-3 rounded-xl bg-besmora-pepsi text-white font-bold border-2 border-besmora-gold shadow-md hover:bg-besmora-pepsiLight transition">
            {dict.form.submit}
          </button>
          <p className="text-xs text-slate-500 text-center">{dict.form.savedNote}</p>
        </form>
      )}
    </div>
  );
}
