"use client";
import React from "react";
import { getDictionary } from "../../../../dictionaries/get-dictionary";
import { toursData } from "../../../../data/tours";
import { TopBar } from "../../../../components/TopBar";
import { AutoSlider } from "../../../../components/AutoSlider";
import { BookingForm } from "../../../../components/BookingForm";

export default function TourDetailsPage({ params }) {
  const dict = getDictionary(params.lang);
  const tour = toursData.find((t) => t.id === params.id) || toursData[0];
  const isAr = params.lang === "ar";
  const title = isAr ? tour.title.ar : tour.title.en;
  const schedule = isAr ? tour.schedule.ar : tour.schedule.en;
  const itinerary = isAr ? tour.itinerary.ar : tour.itinerary.en;
  const included = isAr ? tour.included.ar : tour.included.en;
  const notIncluded = isAr ? tour.notIncluded.ar : tour.notIncluded.en;

  const addToCart = () => {
    const existing = JSON.parse(localStorage.getItem("besmora_cart") || "[]");
    existing.push({ id: tour.id, title, price: tour.price });
    localStorage.setItem("besmora_cart", JSON.stringify(existing));
    window.dispatchEvent(new Event("cartUpdated"));
    alert(isAr ? "تمت إضافة الرحلة للسلة!" : "Added to your booking cart!");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <TopBar lang={params.lang} dict={dict} />
      <main className="flex-1 max-w-5xl mx-auto px-4 py-8 space-y-8">
        <div className="bg-white p-6 md:p-8 rounded-3xl border-2 border-besmora-gold shadow-lg space-y-6">
          <AutoSlider images={tour.images} alt={title} />
          <div className="flex flex-wrap justify-between items-center gap-4 border-b-2 border-besmora-gold pb-4">
            <h1 className="text-2xl md:text-3xl font-extrabold text-besmora-pepsi">{title}</h1>
            <div className="flex items-center gap-3">
              <span className="px-4 py-2 rounded-xl bg-besmora-gold text-slate-900 font-extrabold text-lg">
                ${tour.price}
              </span>
              <button onClick={addToCart} className="px-5 py-2.5 rounded-xl bg-besmora-pepsi text-white font-bold border-2 border-besmora-gold shadow">
                {dict.tours.addToCart}
              </button>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-besmora-beige border-2 border-besmora-pepsi font-bold text-sm text-besmora-pepsi">
            {schedule}
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-extrabold text-besmora-pepsi">{isAr ? "تفاصيل البرنامج:" : "Itinerary:"}</h2>
            <ul className="space-y-2 list-disc list-inside text-slate-700">
              {itinerary.map((step, i) => <li key={i}>{step}</li>)}
            </ul>
          </div>

          <div className="grid md:grid-cols-2 gap-6 pt-2">
            <div className="p-5 rounded-2xl bg-green-50 border-2 border-green-600 space-y-2">
              <h3 className="font-extrabold text-green-800">{isAr ? "المشمول (Included):" : "Included:"}</h3>
              <ul className="space-y-1.5 text-sm text-green-950 list-disc list-inside">
                {included.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>
            <div className="p-5 rounded-2xl bg-amber-50 border-2 border-amber-600 space-y-2">
              <h3 className="font-extrabold text-amber-900">{isAr ? "غير المشمول (Not Included):" : "Not Included:"}</h3>
              <ul className="space-y-1.5 text-sm text-amber-950 list-disc list-inside">
                {notIncluded.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>
          </div>
        </div>

        <div className="max-w-xl mx-auto">
          <BookingForm dict={dict} selectedTourTitle={title} />
        </div>
      </main>
    </div>
  );
}
