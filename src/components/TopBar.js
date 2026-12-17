"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Globe, ShoppingCart, HelpCircle, X, Trash2 } from "lucide-react";
import { languagesList } from "../i18n-config";

export function TopBar({ lang, dict }) {
  const [showLangs, setShowLangs] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const loadCart = () => {
      const saved = JSON.parse(localStorage.getItem("besmora_cart") || "[]");
      setCart(saved);
    };
    loadCart();
    window.addEventListener("cartUpdated", loadCart);
    return () => window.removeEventListener("cartUpdated", loadCart);
  }, []);

  const removeFromCart = (index) => {
    const updated = cart.filter((_, i) => i !== index);
    localStorage.setItem("besmora_cart", JSON.stringify(updated));
    setCart(updated);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <header className="sticky top-0 z-50 bg-besmora-beige/95 backdrop-blur border-b-2 border-besmora-gold shadow-sm">
        <div className="max-w-7xl mx-auto px-3 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <Link href={`/${lang}`} className="px-3 py-1.5 rounded-lg border-2 border-besmora-gold bg-besmora-pepsi text-white font-bold text-sm shadow">
            BESMORA TOURS GLOBAL
          </Link>
          <nav className="flex flex-wrap items-center gap-1.5">
            <Link href={`/${lang}`} className="px-3 py-1.5 rounded-lg border-2 border-besmora-pepsi bg-white text-besmora-pepsi font-bold text-xs">
              {dict.nav.home}
            </Link>
            <a href={`/${lang}#about`} className="px-3 py-1.5 rounded-lg border-2 border-besmora-pepsi bg-white text-besmora-pepsi font-bold text-xs">
              {dict.nav.about}
            </a>
            <a href={`/${lang}#tours`} className="px-3 py-1.5 rounded-lg border-2 border-besmora-pepsi bg-white text-besmora-pepsi font-bold text-xs">
              {dict.nav.tours}
            </a>
            <a href={`/${lang}#terms`} className="px-2.5 py-1.5 rounded-lg border-2 border-besmora-gold bg-besmora-goldLight/40 text-besmora-pepsi font-bold text-xs flex items-center gap-1">
              <HelpCircle className="w-4 h-4" />
              <span className="hidden sm:inline">{dict.nav.terms}</span>
            </a>
            <button onClick={() => setShowCart(true)} className="px-3 py-1.5 rounded-lg border-2 border-besmora-pepsi bg-besmora-pepsi text-white font-bold text-xs flex items-center gap-1">
              <ShoppingCart className="w-4 h-4 text-besmora-goldLight" />
              <span>{cart.length}</span>
            </button>
            <div className="relative">
              <button onClick={() => setShowLangs(!showLangs)} className="px-3 py-1.5 rounded-lg border-2 border-besmora-gold bg-white text-besmora-pepsi font-bold text-xs flex items-center gap-1">
                <Globe className="w-4 h-4" />
                <span className="uppercase">{lang}</span>
              </button>
              {showLangs && (
                <div className="absolute end-0 mt-2 w-52 max-h-72 overflow-y-auto bg-white border-2 border-besmora-gold rounded-xl shadow-xl p-2 grid gap-1 z-50">
                  {languagesList.map((l) => (
                    <Link key={l.code} href={`/${l.code}`} onClick={() => setShowLangs(false)} className="px-3 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-2 hover:bg-besmora-beige">
                      <span>{l.flag}</span>
                      <span>{l.name}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>
        </div>
      </header>
      {showCart && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-besmora-beige border-2 border-besmora-gold rounded-2xl max-w-md w-full p-5 shadow-2xl">
            <div className="flex justify-between items-center border-b border-besmora-gold pb-3 mb-4">
              <h3 className="text-lg font-bold text-besmora-pepsi">{dict.cart.title}</h3>
              <button onClick={() => setShowCart(false)} className="p-1 rounded-lg border border-besmora-pepsi text-besmora-pepsi"><X className="w-5 h-5" /></button>
            </div>
            {cart.length === 0 ? <p className="text-center py-4">{dict.cart.empty}</p> : (
              <div className="space-y-2 max-h-60 overflow-y-auto mb-4">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center bg-white p-3 rounded-xl border border-besmora-gold">
                    <div><p className="font-bold text-xs text-besmora-pepsi">{item.title}</p><p className="text-xs font-bold text-amber-700">${item.price}</p></div>
                    <button onClick={() => removeFromCart(idx)} className="text-red-600"><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
            )}
            {cart.length > 0 && (
              <div className="border-t border-besmora-gold pt-3">
                <div className="flex justify-between font-bold mb-3 text-besmora-pepsi"><span>{dict.cart.total}:</span><span>${total}</span></div>
                <a href={`/${lang}#booking-voucher`} onClick={() => setShowCart(false)} className="block w-full text-center py-2 rounded-xl bg-besmora-pepsi text-white font-bold border-2 border-besmora-gold">{dict.cart.checkout}</a>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
