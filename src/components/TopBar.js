"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Globe, ShoppingCart, HelpCircle, Phone, Search, Menu, X, Trash2, MessageCircle, Compass } from "lucide-react";
import { languagesList } from "../i18n-config";

export function TopBar({ lang, dict }) {
  const [showLangs, setShowLangs] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState([]);
  const [logoError, setLogoError] = useState(false);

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

  const handleSearch = (e) => {
    e.preventDefault();
    window.location.href = `/${lang}#tours`;
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white shadow-md border-b-2 border-besmora-gold">
        <div className="grid grid-cols-2 text-xs">
          <div className="bg-besmora-beigeDark px-3 py-2 flex items-center justify-start gap-2 border-b border-besmora-gold/40">
            <a href="https://wa.me" target="_blank" title="WhatsApp" className="p-1.5 rounded-lg bg-white border border-besmora-gold text-green-600">
              <MessageCircle className="w-4 h-4" />
            </a>
            <a href="https://facebook.com" target="_blank" title="Facebook" className="px-2 py-1 rounded-lg bg-white border border-besmora-gold text-besmora-pepsi font-extrabold">
              f
            </a>
            <a href="https://instagram.com" target="_blank" title="Instagram" className="px-2 py-1 rounded-lg bg-white border border-besmora-gold text-pink-600 font-extrabold">
              IG
            </a>
            <a href="https://tripadvisor.com" target="_blank" title="TripAdvisor" className="px-2 py-1 rounded-lg bg-white border border-besmora-gold text-emerald-700 font-extrabold">
              TA
            </a>
          </div>

          <div className="bg-besmora-pepsi text-white px-3 py-2 flex items-center justify-end gap-2 border-b border-besmora-gold/40">
            <a href="tel:+201000000000" title="Call Us" className="p-1.5 rounded-lg border border-besmora-gold/60">
              <Phone className="w-4 h-4 text-besmora-goldLight" />
            </a>
            <button onClick={() => setShowCart(true)} className="p-1.5 rounded-lg border border-besmora-gold/60 flex items-center gap-1">
              <ShoppingCart className="w-4 h-4 text-besmora-goldLight" />
              <span className="font-bold text-xs">{cart.length}</span>
            </button>
            <a href={`/${lang}#terms`} title={dict.nav.terms} className="p-1.5 rounded-lg border border-besmora-gold/60">
              <HelpCircle className="w-4 h-4 text-besmora-goldLight" />
            </a>
            <div className="relative">
              <button onClick={() => setShowLangs(!showLangs)} className="p-1.5 rounded-lg border border-besmora-gold bg-white text-besmora-pepsi font-bold flex items-center gap-1">
                <Globe className="w-4 h-4" />
                <span className="uppercase text-[11px]">{lang}</span>
              </button>
              {showLangs && (
                <div className="absolute end-0 mt-2 w-52 max-h-72 overflow-y-auto bg-white text-slate-800 border-2 border-besmora-gold rounded-xl shadow-xl p-2 grid gap-1 z-50">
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

        <div className="bg-besmora-beige/70 py-3 px-4 flex justify-center items-center">
          <Link href={`/${lang}`} className="flex items-center gap-3">
            {!logoError ? (
              <img
                src="/logo.png"
                alt="Besmora Tours Logo"
                onError={() => setLogoError(true)}
                className="h-12 w-12 object-contain rounded-full border-2 border-besmora-gold bg-white p-0.5 shadow"
              />
            ) : (
              <div className="h-12 w-12 rounded-full border-2 border-besmora-gold bg-besmora-pepsi flex items-center justify-center shadow">
                <Compass className="w-7 h-7 text-besmora-goldLight" />
              </div>
            )}
            <div className="text-start">
              <span className="block text-xl md:text-2xl font-extrabold text-besmora-pepsi leading-tight">
                BESMORA <span className="text-amber-600">Tours Global</span>
              </span>
              <span className="block text-[11px] font-semibold text-slate-600">
                Luxury Private VIP Tours in Egypt
              </span>
            </div>
          </Link>
        </div>

        <div className="bg-white px-4 pb-3 pt-1 flex items-center gap-2 max-w-4xl mx-auto">
          <form onSubmit={handleSearch} className="flex-1 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === "ar" ? "ابحث عن باقات أو وجهات أو تجارب..." : "Search packages, destinations or experiences..."}
              className="w-full py-2 px-4 pe-10 rounded-full border-2 border-besmora-gold/70 bg-besmora-beige/40 text-sm focus:border-besmora-pepsi outline-none"
            />
            <button type="submit" className="absolute end-3 top-1/2 -translate-y-1/2 text-besmora-pepsi">
              <Search className="w-4 h-4" />
            </button>
          </form>
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2.5 rounded-xl border-2 border-besmora-pepsi bg-white text-besmora-pepsi hover:bg-besmora-pepsi hover:text-white transition"
          >
            {showMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {showMenu && (
          <nav className="bg-besmora-beige border-t-2 border-besmora-gold px-4 py-3 grid grid-cols-2 sm:grid-cols-4 gap-2 max-w-4xl mx-auto">
            <Link href={`/${lang}`} onClick={() => setShowMenu(false)} className="px-3 py-2 rounded-lg border-2 border-besmora-pepsi bg-white text-besmora-pepsi font-bold text-xs text-center">
              {dict.nav.home}
            </Link>
            <a href={`/${lang}#about`} onClick={() => setShowMenu(false)} className="px-3 py-2 rounded-lg border-2 border-besmora-pepsi bg-white text-besmora-pepsi font-bold text-xs text-center">
              {dict.nav.about}
            </a>
            <a href={`/${lang}#tours`} onClick={() => setShowMenu(false)} className="px-3 py-2 rounded-lg border-2 border-besmora-pepsi bg-white text-besmora-pepsi font-bold text-xs text-center">
              {dict.nav.tours}
            </a>
            <a href={`/${lang}#terms`} onClick={() => setShowMenu(false)} className="px-3 py-2 rounded-lg border-2 border-besmora-gold bg-besmora-goldLight/40 text-besmora-pepsi font-bold text-xs text-center">
              {dict.nav.terms}
            </a>
          </nav>
        )}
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
