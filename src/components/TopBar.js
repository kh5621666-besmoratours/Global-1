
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
      
<svg className="h-24 w-32 mb-1" viewBox="0 0 220 150" fill="none" xmlns="http://w3.org">
  {/* الكرة الأرضية الكحلي */}
  <circle cx="88" cy="86" r="36" stroke="#0B1D3A" strokeWidth="3.5" />
  <ellipse cx="88" cy="86" rx="16" ry="36" stroke="#0B1D3A" strokeWidth="2.8" />
  <path d="M53 76 Q88 84 123 76" stroke="#0B1D3A" strokeWidth="2.8" />
  <path d="M53 96 Q88 104 123 96" stroke="#0B1D3A" strokeWidth="2.8" />
  {/* مسار الطيران الدائري حول الكرة */}
  <path d="M52 64 C32 82, 48 112, 92 104 C122 98, 134 78, 120 66" stroke="#0B1D3A" strokeWidth="3.2" strokeLinecap="round" />
  <path d="M44 74 C36 90, 44 106, 62 114" stroke="#0B1D3A" strokeWidth="2.5" strokeLinecap="round" />
  {/* الطيارة الكحلي */}
  <g transform="translate(64, 24) rotate(-22)">
    <path d="M0 18 L18 14 L24 2 L29 2 L26 13 L42 10 L47 4 L51 5 L47 13 L51 19 L47 20 L42 15 L26 18 L29 29 L24 29 L18 19 L0 21 Z" fill="#0B1D3A" />
  </g>
  {/* تمثال الحرية الكحلي */}
  <g stroke="#0B1D3A" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
    {/* الشعلة والذراع المرفوعة */}
    <path d="M135 58 L135 32" strokeWidth="3.5" />
    <path d="M131 32 L139 32 L137 26 L133 26 Z" fill="#0B1D3A" />
    <path d="M135 24 C132 20, 134 15, 136 13 C138 16, 139 20, 135 24 Z" fill="#0B1D3A" />
    {/* الرأس والتاج */}
    <circle cx="150" cy="44" r="5.5" fill="#FAF5EC" />
    <path d="M144 39 L141 34 M147 37 L146 31 M150 36 L150 30 M153 37 L154 31 M156 39 L159 34" strokeWidth="2" />
    {/* الجسم والكتاب */}
    <path d="M135 48 Q144 52 150 51 L158 55 L162 66 L155 70" />
    <rect x="155" y="61" width="7" height="9" rx="1" fill="#FAF5EC" />
    <path d="M143 52 L141 72 M153 53 L155 72" />
  </g>
  {/* الهرم الذهبي الهندسي */}
  <g stroke="#C5A059" strokeWidth="3.2" strokeLinejoin="round" fill="#FAF5EC">
    <polygon points="104,124 146,66 188,124" />
    <polygon points="117,117 146,77 175,117" strokeWidth="2.6" />
    <polygon points="130,110 146,88 162,110" strokeWidth="2.2" />
    <line x1="146" y1="66" x2="146" y2="124" strokeWidth="2.8" />
    <line x1="126" y1="95" x2="166" y2="95" strokeWidth="2.4" />
    <line x1="115" y1="109" x2="177" y2="109" strokeWidth="2.4" />
  </g>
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
