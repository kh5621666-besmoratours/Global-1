(Enter file contents here)
const dictionaries = {
  en: {
    nav: { home: "Home", about: "About Us", tours: "VIP Tours", terms: "Terms & Contact" },
    hero: {
      badge: "BESMORA TOURS GLOBAL USA",
      title: "Discover Egypt in Pure Luxury & Bright Comfort",
      subtitle: "Tailor-made private VIP tours to the Pyramids, Alexandria, Luxor, Sharm El Sheikh, and Hurghada.",
      cta: "Explore Our 7 Exclusive Packages",
    },
    about: {
      title: "Who We Are",
      desc: "Besmora Tours Global brings you unforgettable, safe, and luxurious travel experiences across Egypt with private air-conditioned vehicles and expert multilingual guides.",
    },
    tours: { title: "Our 7 Signature VIP Packages", viewDetails: "View Tour & Book", addToCart: "Add to Cart", bookNow: "Book Now" },
    cart: { title: "Your Booking Cart", empty: "Your cart is currently empty.", total: "Total Amount", checkout: "Complete Booking" },
    form: {
      title: "Passenger Details & Instant Voucher",
      name: "Full Name",
      email: "Email Address",
      phone: "WhatsApp / Phone Number",
      date: "Preferred Tour Date",
      guests: "Number of Guests",
      submit: "Confirm Booking & Send to Gmail",
      savedNote: "Your details are automatically saved for your next visit.",
    },
    footer: {
      termsTitle: "Terms & Conditions",
      termsText: "Free cancellation up to 24 hours before the trip. Instant confirmation voucher sent upon booking.",
      contactTitle: "Contact Us Directly",
      rights: "All Rights Reserved © Besmora Tours Global",
    },
  },
  ar: {
    nav: { home: "الرئيسية", about: "من نحن", tours: "الرحلات والباقات", terms: "الشروط والتواصل" },
    hero: {
      badge: "بيسمورا تورز العالمية",
      title: "اكتشف مصر بأعلى درجات الفخامة والبهجة",
      subtitle: "رحلات خاصة VIP مصممة خصيصاً لك إلى الأهرامات، الإسكندرية، الفيوم، الأقصر وأسوان.",
      cta: "استكشف باقاتنا الـ 7 المميزة",
    },
    about: {
      title: "من نحن",
      desc: "شركة بيسمورا تورز تقدم لك تجارب سياحية فاخرة وآمنة لا تُنسى في جميع أنحاء مصر بسيارات حديثة مكيفة ومرشدين محترفين يتحدثون لغتك.",
    },
    tours: { title: "باقات رحلاتنا الـ 7 الحصرية", viewDetails: "تفاصيل الباقة والحجز", addToCart: "أضف للسلة", bookNow: "احجز الآن" },
    cart: { title: "سلة الحجوزات", empty: "السلة فارغة حالياً.", total: "الإجمالي", checkout: "إتمام الحجز" },
    form: {
      title: "بيانات المسافر وإصدار الفاتورة",
      name: "الاسم بالكامل",
      email: "البريد الإلكتروني",
      phone: "رقم الواتساب / الهاتف",
      date: "تاريخ الرحلة المفضل",
      guests: "عدد الأفراد",
      submit: "تأكيد الحجز وإرسال الفاتورة",
      savedNote: "يتم حفظ بياناتك تلقائياً لتسهيل حجوزاتك القادمة.",
    },
    footer: {
      termsTitle: "الشروط والأحكام",
      termsText: "إلغاء مجاني حتى 24 ساعة قبل موعد الرحلة. يصلك إيصال الحجز المؤكد فوراً.",
      contactTitle: "تواصل معنا مباشرة",
      rights: "جميع الحقوق محفوظة © بيسمورا تورز العالمية",
    },
  },
};

export const getDictionary = (lang) => {
  return dictionaries[lang] || dictionaries.en;
};
