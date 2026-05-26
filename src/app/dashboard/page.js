"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {
    const [userName, setUserName] = useState("");

    useEffect(() => {

    const user = localStorage.getItem("masterclassUser");
    setUserName(user);

    if (!user) {

      window.location.href = "/paiement";

    }

  }, []);

 const targetDate = new Date("2026-06-06T18:00:00");

  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {

    const interval = setInterval(() => {

      const now = new Date();

      const difference = targetDate - now;

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));

      const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
      );

      const minutes = Math.floor(
        (difference / 1000 / 60) % 60
      );

      const seconds = Math.floor(
        (difference / 1000) % 60
      );

      setTimeLeft({
        days,
        hours,
        minutes,
        seconds,
      });

    }, 1000);

    return () => clearInterval(interval);

  }, []);

  return (

    <main className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold text-blue-400 mb-10">
        Bienvenue {userName}
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        <div className="bg-white/10 p-8 rounded-3xl">

          <h2 className="text-3xl font-bold mb-6">
            ⏳ Début de la masterclass
          </h2>

          <div className="text-3xl font-bold text-green-400 space-y-2">

            <p>{timeLeft.days} jours</p>

            <p>{timeLeft.hours} heures</p>

            <p>{timeLeft.minutes} minutes</p>

            <p>{timeLeft.seconds} secondes</p>

          </div>

        </div>

        <div className="bg-white/10 p-8 rounded-3xl">

          <h2 className="text-3xl font-bold mb-4">
            📚 Programme
          </h2>

          <ul className="space-y-3 text-gray-300">

            <li>YouTube</li>

            <li>Facebook</li>

            <li>Instagram</li>

            <li>TikTok</li>

          </ul>

        </div>

        <div className="bg-white/10 p-8 rounded-3xl">

          <h2 className="text-3xl font-bold mb-4">
            🔗 Groupe WhatsApp
          </h2>

          <a
            href="https://chat.whatsapp.com/DP2Co1ea9VX1vPDNf3izBY?s=cl&p=a&mlu=3"
            target="_blank"
            className="bg-green-500 px-6 py-3 rounded-xl inline-block mt-4"
          >
            Rejoindre
          </a>

        </div>

      </div>
      <section className="mt-20">

        <h2 className="text-4xl font-bold text-center mb-10">
          🎥 Vidéos Premium
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          <div className="bg-white/10 p-6 rounded-3xl">

            <iframe
              className="w-full rounded-2xl"
              height="315"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="YouTube video"
              allowFullScreen
            ></iframe>

            <h3 className="text-2xl font-bold mt-6">
              Formation YouTube
            </h3>

          </div>

          <div className="bg-white/10 p-6 rounded-3xl">

            <iframe
              className="w-full rounded-2xl"
              height="315"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="YouTube video"
              allowFullScreen
            ></iframe>

            <h3 className="text-2xl font-bold mt-6">
              Formation TikTok
            </h3>

          </div>

        </div>

      </section>
            <div className="mt-20 text-center">

        <button
          onClick={() => {

            localStorage.removeItem("masterclassUser");

            window.location.href = "/";

          }}
          className="bg-red-500 px-10 py-4 rounded-2xl text-2xl font-bold hover:bg-red-600 transition"
        >
          Déconnexion
        </button>

      </div>
            <section className="mt-20">

              <section className="mt-20">

        <h2 className="text-4xl font-bold text-center mb-10">
          🏆 Certificat Officiel
        </h2>

        <div className="bg-white text-black p-12 rounded-3xl max-w-4xl mx-auto text-center">

          <h1 className="text-5xl font-bold text-blue-700 mb-6">
            CERTIFICAT
          </h1>

          <p className="text-2xl mt-8">
            Ce certificat est décerné à
          </p>

          <h2 className="text-5xl font-extrabold mt-6 text-purple-700">
            {userName}
          </h2>

          <p className="text-2xl mt-10 leading-10">

            Pour sa participation à la masterclass
            sur l'utilisation des plateformes numériques :
            YouTube, Facebook, Instagram et TikTok.

          </p>

          <div className="mt-16 flex justify-between items-center">

            <div>

              <p className="text-xl">
                Formateur
              </p>

              <h3 className="text-3xl font-bold mt-4">
                Jephte Eyambo
              <p className="mt-4 text-lg">
                Formateur Officiel
              </p>
              </h3>

            </div>

            <div>

              <p className="text-xl">
                Matricule
              <p className="mt-4 text-lg">
                Juin 2026
              </p>
              </p>

              <h3 className="text-3xl font-bold mt-4">
                MASTER-2026
              </h3>

          <button
            onClick={() => window.print()}
            className="mt-16 bg-blue-600 text-white px-10 py-4 rounded-2xl text-2xl font-bold hover:bg-blue-700 transition"
          >
            Télécharger le certificat

          </button>
        </div>

   return (
  <main>
    ...
  </main>
);
}
)