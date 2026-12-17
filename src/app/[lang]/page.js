import Link from "next/link";
import { getDictionary } from "../../dictionaries/get-dictionary";
import { toursData } from "../../data/tours";
import { TopBar } from "../../components/TopBar";
import { AutoSlider } from "../../components/AutoSlider";
import { BookingForm } from "../../components/BookingForm";

const aboutImages = [
  "https://unsplash.com",
  "https://unsplash.com",
  "https://unsplash.com",
];

export default function HomePage({ params }) {
  const dict = getDictionary(params.lang);
  return (
    <div className="min-h-screen flex flex-col">
      <TopBar lang={params.lang} dict={dict} />

      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 space-y-14">
        <section className="bg-gradient-to-br from-besmora-pepsi to-besmora-pepsiLight text-white rounded-3xl p-8 md:p-12 border-4 border-besmora-gold shadow-xl text-center space-y-5">
          <span className="inline-block px-4 py-1.5 rounded-full bg-besmora-gold text-slate-900 font-extrabold text-xs tracking-wider">
            {dict.hero.badge}
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">{dict.hero.title}</h1>
          <p className="max-w-2xl mx-auto text-besmora-beige text-base md:text-lg">{dict.hero.subtitle}</p>
          <a href="#tours" className="inline-block px-7 py-3.5 rounded-xl bg-besmora-gold text-slate-900 font-extrabold border-2 border-white shadow-lg">
            {dict.hero.cta}
          </a>
        </section>

        <section id="about" className="grid md:grid-cols-2 gap-8 items-center bg-white p-6 md:p-8 rounded-3xl border-2 border-besmora-gold shadow-md">
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-besmora-pepsi border-b-2 border-besmora-gold pb-2 inline-block">
              {dict.about.title}
            </h2>
            <p className="text-slate-700 leading-relaxed text-base md:text-lg">{dict.about.desc}</p>
          </div>
          <AutoSlider images={aboutImages} alt="Besmora Tours VIP" />
        </section>

        <section id="tours" className="space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-besmora-pepsi text-center">
            {dict.tours.title}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {toursData.map((tour) => (
              <div key={tour.id} className="bg-white rounded-2xl border-2 border-besmora-gold overflow-hidden shadow-md flex flex-col justify-between">
                <div>
                  <img src={tour.images[0]} alt={tour.title[params.lang] || tour.title.en} className="w-full h-48 object-cover border-b-2 border-besmora-gold" />
                  <div className="p-5 space-y-2">
                    <span className="inline-block px-3 py-1 rounded-lg bg-besmora-beige border border-besmora-gold text-besmora-pepsi font-bold text-xs">
                      ${tour.price} / Person
                    </span>
                    <h3 className="text-lg font-extrabold text-besmora-pepsi">
                      {tour.title[params.lang] || tour.title.en}
                    </h3>
                    <p className="text-sm text-slate-600 line-clamp-3">
                      {tour.shortDesc[params.lang] || tour.shortDesc.en}
                    </p>
                  </div>
                </div>
                <div className="p-5 pt-0">
                  <Link
                    href={`/${params.lang}/tours/${tour.id}`}
                    className="block w-full text-center py-2.5 rounded-xl bg-besmora-pepsi text-white font-bold border-2 border-besmora-gold hover:bg-besmora-pepsiLight transition"
                  >
                    {dict.tours.viewDetails}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-xl mx-auto">
          <BookingForm dict={dict} />
        </section>
      </main>

      <footer id="terms" className="bg-besmora-pepsi text-white border-t-4 border-besmora-gold mt-12 py-10 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <h4 className="text-lg font-extrabold text-besmora-gold">{dict.footer.termsTitle}</h4>
            <p className="text-sm text-besmora-beige">{dict.footer.termsText}</p>
          </div>
          <div className="space-y-3">
            <h4 className="text-lg font-extrabold text-besmora-gold">{dict.footer.contactTitle}</h4>
            <p className="text-sm">Email: kh5621666@gmail.com | WhatsApp: +20 100 000 0000</p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a href="https://facebook.com" target="_blank" className="px-3 py-1.5 rounded-lg bg-white text-besmora-pepsi font-bold text-xs border-2 border-besmora-gold">Facebook</a>
              <a href="https://instagram.com" target="_blank" className="px-3 py-1.5 rounded-lg bg-white text-besmora-pepsi font-bold text-xs border-2 border-besmora-gold">Instagram</a>
              <a href="https://tripadvisor.com" target="_blank" className="px-3 py-1.5 rounded-lg bg-besmora-gold text-slate-900 font-bold text-xs border-2 border-white">TripAdvisor</a>
            </div>
          </div>
        </div>
        <p className="text-center text-xs text-besmora-goldLight mt-8">{dict.footer.rights}</p>
      </footer>
    </div>
  );
}

