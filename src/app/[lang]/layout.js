import "../globals.css";
import { languagesList } from "../../i18n-config";

export const metadata = {
  title: "Besmora Tours Global | VIP Egypt Tours",
  description: "Luxury private VIP tours in Egypt.",
};

export default function RootLayout({ children, params }) {
  const currentLang = languagesList.find((l) => l.code === params.lang) || languagesList[1];
  return (
    <html lang={currentLang.code} dir={currentLang.dir}>
      <body className="bg-besmora-beige text-slate-800 antialiased">
        {children}
      </body>
    </html>
  );
}
