
"use client";

import { useState } from "react";
import Link from "next/link";

const translations = {
  az: {
    tagline: "Bir toxunuşla!",
    description:
      "NFC texnologiyası ilə əlaqə məlumatlarını, sosial şəbəkələrini və rəqəmsal profilini rahat şəkildə paylaş.",
    download: "Google Play-dən yüklə",
    about: "OZUM mobil tətbiqi",
    aboutDescription:
      "Rəqəmsal dünyada özünü daha rahat təqdim et. OZUM ilə əlaqə məlumatlarını və sosial hesablarını bir yerdə topla və paylaş.",
    features: [
      {
        icon: "📡",
        title: "NFC texnologiyası",
        description: "Bir toxunuşla rəqəmsal profilini paylaş.",
      },
      {
        icon: "👤",
        title: "Rəqəmsal profil",
        description: "Şəxsi məlumatlarını bir yerdə idarə et.",
      },
      {
        icon: "🌐",
        title: "Sosial şəbəkələr",
        description: "Sosial hesablarını rahat şəkildə paylaş.",
      },
      {
        icon: "📇",
        title: "Rəqəmsal vizit kartı",
        description: "Əlaqə məlumatlarını asanlıqla təqdim et.",
      },
    ],
    privacy: "Məxfilik siyasəti",
    terms: "İstifadə şərtləri",
  },
  en: {
    tagline: "One touch away!",
    description:
      "Easily share your contact information, social networks and digital profile using NFC technology.",
    download: "Get it on Google Play",
    about: "OZUM Mobile App",
    aboutDescription:
      "Present yourself more easily in the digital world. Bring your contact information and social accounts together and share them with OZUM.",
    features: [
      {
        icon: "📡",
        title: "NFC Technology",
        description: "Share your digital profile with one touch.",
      },
      {
        icon: "👤",
        title: "Digital Profile",
        description: "Manage your personal information in one place.",
      },
      {
        icon: "🌐",
        title: "Social Networks",
        description: "Easily share your social media accounts.",
      },
      {
        icon: "📇",
        title: "Digital Business Card",
        description: "Share your contact information effortlessly.",
      },
    ],
    privacy: "Privacy Policy",
    terms: "Terms of Service",
  },
  ru: {
    tagline: "Одно касание!",
    description:
      "Легко делитесь контактами, социальными сетями и цифровым профилем с помощью технологии NFC.",
    download: "Скачать в Google Play",
    about: "Мобильное приложение OZUM",
    aboutDescription:
      "Представляйте себя в цифровом мире проще. Объединяйте контактную информацию и социальные сети в одном месте с OZUM.",
    features: [
      {
        icon: "📡",
        title: "Технология NFC",
        description: "Делитесь цифровым профилем одним касанием.",
      },
      {
        icon: "👤",
        title: "Цифровой профиль",
        description: "Управляйте личной информацией в одном месте.",
      },
      {
        icon: "🌐",
        title: "Социальные сети",
        description: "Удобно делитесь своими социальными аккаунтами.",
      },
      {
        icon: "📇",
        title: "Цифровая визитка",
        description: "Легко делитесь контактной информацией.",
      },
    ],
    privacy: "Политика конфиденциальности",
    terms: "Условия использования",
  },
  tr: {
    tagline: "Tek dokunuşla!",
    description:
      "NFC teknolojisi ile iletişim bilgilerini, sosyal ağlarını ve dijital profilini kolayca paylaş.",
    download: "Google Play'den indir",
    about: "OZUM Mobil Uygulaması",
    aboutDescription:
      "Dijital dünyada kendini daha kolay tanıt. OZUM ile iletişim bilgilerini ve sosyal hesaplarını tek bir yerde topla ve paylaş.",
    features: [
      {
        icon: "📡",
        title: "NFC Teknolojisi",
        description: "Dijital profilini tek dokunuşla paylaş.",
      },
      {
        icon: "👤",
        title: "Dijital Profil",
        description: "Kişisel bilgilerini tek bir yerden yönet.",
      },
      {
        icon: "🌐",
        title: "Sosyal Ağlar",
        description: "Sosyal medya hesaplarını kolayca paylaş.",
      },
      {
        icon: "📇",
        title: "Dijital Kartvizit",
        description: "İletişim bilgilerini kolayca paylaş.",
      },
    ],
    privacy: "Gizlilik Politikası",
    terms: "Kullanım Koşulları",
  },
};

type Language = keyof typeof translations;

export default function Home() {
  const [language, setLanguage] = useState<Language>("az");
  const content = translations[language];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#090A10] px-6 py-12 text-white sm:py-16">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="relative mx-auto flex w-full max-w-5xl flex-col">
        {/* Language selector */}
        <nav className="flex justify-end gap-2">
          {(["az", "en", "ru", "tr"] as const).map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={`rounded-lg px-3 py-2 text-xs font-semibold uppercase transition-all ${
                language === lang
                  ? "bg-violet-500 text-white"
                  : "text-gray-400 hover:bg-white/10 hover:text-white"
              }`}
              aria-pressed={language === lang}
            >
              {lang}
            </button>
          ))}
        </nav>

        {/* Hero */}
        <section className="flex flex-col items-center py-20 text-center sm:py-28">
          <h1 className="text-6xl font-bold tracking-tight sm:text-8xl">
            OZUM<span className="text-violet-400">.</span>
          </h1>

          <p className="mt-5 text-xl font-medium text-gray-300 sm:text-2xl">
            {content.tagline}
          </p>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-gray-400 sm:text-base">
            {content.description}
          </p>

          
<a
  href="https://play.google.com/store/apps/details?id=com.ozum"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-9 inline-flex items-center gap-3 rounded-xl border border-white/30 bg-black px-5 py-3.5 text-white transition-all hover:border-white/60 hover:bg-[#151515] hover:-translate-y-1"
>
  <img
  src="https://upload.wikimedia.org/wikipedia/commons/5/55/Google_Play_2016_icon.svg"
  alt="Google Play"
  className="h-9 w-9 shrink-0 object-contain"
/>
  <span className="flex flex-col items-start leading-tight">
    <span className="text-[10px] text-gray-400">
      {language === "az"
        ? "GOOGLE PLAY-DƏ"
        : language === "ru"
          ? "ДОСТУПНО В"
          : language === "tr"
            ? "GOOGLE PLAY'DE"
            : "GET IT ON"}
    </span>
    <span className="text-lg font-semibold">
      Google Play
    </span>
  </span>
</a>

        </section>

        {/* About and features */}
        <section className="pb-20">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold sm:text-3xl">
              {content.about}
              <span className="text-violet-400">.</span>
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
              {content.aboutDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {content.features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all hover:-translate-y-1 hover:border-violet-500/40 hover:bg-violet-500/[0.05]"
              >
                <span className="text-3xl">{feature.icon}</span>
                <h3 className="mt-5 font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-auto border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row">
            <p className="text-sm text-gray-500">
              © 2026 OZUM ·{" "}
              <a
                href="https://orkhanasgarli.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-violet-400"
              >
                Orkhan Asgarli
              </a>
            </p>

            <div className="flex flex-wrap justify-center gap-5 text-sm text-gray-400">
              <Link
                href="/privacy"
                className="transition-colors hover:text-violet-400"
              >
                {content.privacy}
              </Link>

              <Link
                href="/terms"
                className="transition-colors hover:text-violet-400"
              >
                {content.terms}
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
