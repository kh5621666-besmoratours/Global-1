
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
      <header className="sticky top-0 z-50 bg-besmora-beige shadow-sm border-b border-besmora-gold/60">
        <div className="bg-[#0B1D3A] text-white px-4 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="text-white hover:text-[#D4AF37] transition">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96A10 10 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04Z" />
              </svg>
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X" className="text-white hover:text-[#D4AF37] transition">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="text-white hover:text-[#D4AF37] transition">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
              </svg>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="text-white hover:text-[#D4AF37] transition">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M21.58 7.19c-.23-.86-.91-1.54-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42c-.86.23-1.54.91-1.77 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81c.23.86.91 1.54 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42c.86-.23 1.54-.91 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81zM10 15V9l5.2 3-5.2 3z" />
              </svg>
            </a>
          </div>

          <div className="flex items-center gap-3.5 text-[#E5D3B3]">
            <button onClick={() => setShowCart(true)} aria-label="Cart" className="relative hover:text-white transition flex items-center">
              <ShoppingCart className="w-5 h-5 stroke-[1.75]" />
              {cart.length > 0 && (
                <span className="-ms-1 -mt-3 text-[10px] font-bold bg-[#D4AF37] text-[#0B1D3A] px-1.5 rounded-full">
                  {cart.length}
                </span>
              )}
            </button>

            <a href={`/${lang}#terms`} title={dict.nav.terms} aria-label="Help & Terms" className="hover:text-white transition">
              <HelpCircle className="w-5 h-5 stroke-[1.75]" />
            </a>

            <div className="relative">
              <button onClick={() => setShowLangs(!showLangs)} aria-label="Languages" className="hover:text-white transition flex items-center gap-1">
                <Globe className="w-5 h-5 stroke-[1.75]" />
              </button>
              {showLangs && (
                <div className="absolute end-0 mt-2 w-52 max-h-72 overflow-y-auto bg-white text-slate-800 border-2 border-[#D4AF37] rounded-xl shadow-xl p-2 grid gap-1 z-50">
                  {languagesList.map((l) => (
                    <Link key={l.code} href={`/${l.code}`} onClick={() => setShowLangs(false)} className="px-3 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-2 hover:bg-besmora-beige">
                      <span>{l.flag}</span>
                      <span>{l.name}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="py-4 px-4 flex flex-col items-center justify-center text-center bg-gradient-to-b from-[#F5EFE6] to-besmora-beige">
          <Link href={`/${lang}`} className="flex flex-col items-center">
            <svg className="h-20 w-24 mb-1 drop-shadow" viewBox="0 0 200 160" fill="none" xmlns="http://w3.org">
  <circle cx="100" cy="80" r="68" stroke="#D4AF37" strokeWidth="4" fill="#FAF5EC" />
  <circle cx="100" cy="80" r="60" stroke="#0B1D3A" strokeWidth="2" strokeDasharray="4 3" />
  <polygon points="38,118 82,58 126,118" fill="#D4AF37" />
  <polygon points="82,58 126,118 96,118" fill="#9A7B3E" />
  <polygon points="96,118 130,72 164,118" fill="#C5A059" />
  <rect x="132" y="54" width="8" height="44" rx="2" fill="#0B1D3A" />
  <polygon points="128,54 144,54 136,42" fill="#D4AF37" />
  <path d="M28 72 C65 40, 125 32, 174 46" stroke="#0B1D3A" strokeWidth="3.5" strokeLinecap="round" />
  <polygon points="178,46 162,40 166,52" fill="#D4AF37" />
</svg>

            <span className="text-3xl md:text-4xl font-serif font-extrabold tracking-widest text-[#0B1D3A]">
              BESMORA
            </span>
            <span className="text-xs md:text-sm font-bold tracking-[0.25em] text-[#9A7B3E] mt-0.5">
              TOURS GLOBAL USA
            </span>
          </Link>
        </div>
      </header>

      {showCart && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-besmora-beige border-2 border-[#D4AF37] rounded-2xl max-w-md w-full p-5 shadow-2xl">
            <div className="flex justify-between items-center border-b border-[#D4AF37] pb-3 mb-4">
              <h3 className="text-lg font-bold text-[#0B1D3A]">{dict.cart.title}</h3>
              <button onClick={() => setShowCart(false)} className="p-1 rounded-lg border border-[#0B1D3A] text-[#0B1D3A]">
                <X className="w-5 h-5" />
              </button>
            </div>
            {cart.length === 0 ? (
              <p className="text-center py-4">{dict.cart.empty}</p>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto mb-4">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center bg-white p-3 rounded-xl border border-[#D4AF37]">
                    <div>
                      <p className="font-bold text-xs text-[#0B1D3A]">{item.title}</p>
                      <p className="text-xs font-bold text-amber-700">${item.price}</p>
                    </div>
                    <button onClick={() => removeFromCart(idx)} className="text-red-600">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            {cart.length > 0 && (
              <div className="border-t border-[#D4AF37] pt-3">
                <div className="flex justify-between font-bold mb-3 text-[#0B1D3A]">
                  <span>{dict.cart.total}:</span>
                  <span>${total}</span>
                </div>
                <a href={`/${lang}#custom-trip`} onClick={() => setShowCart(false)} className="block w-full text-center py-2 rounded-xl bg-[#0B1D3A] text-white font-bold border-2 border-[#D4AF37]">
                  {dict.cart.checkout}
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
