"use client";

import { useState } from "react";

export default function Home() {
  const [success, setSuccess] = useState(false);

  return (
    <main className="min-h-screen bg-gradient-to-r from-black via-purple-950 to-indigo-950 text-white">

      {/* NAVBAR */}
      <header className="flex items-center justify-between px-10 py-6 border-b border-purple-800">
        <h1 className="text-4xl font-bold text-blue-400">
          MASTERCLASS
        </h1>

        <nav className="hidden md:flex gap-10 text-lg">
          <a href="#">Accueil</a>
          <a href="#programme">Programme</a>
          <a href="#contact">Contact</a>
        </nav>

        <a
          href="/connexion"
          className="bg-blue-500 px-6 py-3 rounded-xl"
        >
          S'inscrire
        </a>
      </header>

      {/* HERO */}
      <section className="grid md:grid-cols-2 items-center px-10 py-20 gap-10">

        <div>
          <p className="text-blue-400 mb-4 text-lg">
            🚀 Formation spéciale réseaux sociaux
          </p>

          <h2 className="text-6xl font-extrabold leading-tight">
            DEVENEZ <span className="text-blue-400">VISIBLE</span> SUR LES
            PLATEFORMES NUMÉRIQUES
          </h2>

          <p className="text-gray-300 text-xl mt-8 leading-9">
            Découvrez comment utiliser efficacement YouTube,
            Facebook, Instagram et TikTok pour développer
            votre visibilité, votre business et votre audience.
          </p>

          <div className="flex gap-6 mt-10 flex-wrap">

            <a
              href="/connexion"
              className="bg-blue-500 px-8 py-4 rounded-2xl"
            >
              Réserver ma place
            </a>

            <a
              href="#programme"
              className="border border-purple-500 px-8 py-4 rounded-2xl text-xl hover:bg-white/10 transition inline-block"
            >
              Voir le programme
            </a>

          </div>
        </div>

        {/* PHOTO */}
        <div className="flex justify-center">
          <img
            src="/speaker.png"
            alt="Speaker"
            className="w-[420px] rounded-3xl shadow-2xl border-4 border-blue-500"
          />²&
          <img
            src="/logo.png"
            alt="Logo"
            className="w-20"
          />
        </div>

      </section>

          {/* PLATEFORMES */}
      <section className="px-10 py-20">

        <h2 className="text-5xl font-bold text-center mb-16">
          Plateformes enseignées
        </h2>

        <div className="grid md:grid-cols-4 gap-8">

          <div className="bg-white/10 p-8 rounded-3xl text-center hover:scale-105 transition">
            <h3 className="text-5xl font-bold text-red-500">
              YouTube
            </h3>

            <p className="mt-4 text-gray-300">
              Création de chaînes et monétisation
            </p>
          </div>

          <div className="bg-white/10 p-8 rounded-3xl text-center hover:scale-105 transition">
            <h3 className="text-5xl font-bold text-blue-400">
              Facebook
            </h3>

            <p className="mt-4 text-gray-300">
              Publicité et pages professionnelles
            </p>
          </div>

          <div className="bg-white/10 p-8 rounded-3xl text-center hover:scale-105 transition">
            <h3 className="text-5xl font-bold text-pink-500">
              Instagram
            </h3>

            <p className="mt-4 text-gray-300">
              Branding et contenus viraux
            </p>
          </div>

          <div className="bg-white/10 p-8 rounded-3xl text-center hover:scale-105 transition">
            <h3 className="text-5xl font-bold text-cyan-400">
              TikTok
            </h3>

            <p className="mt-4 text-gray-300">
              Vidéos courtes et croissance rapide
            </p>
          </div>

        </div>
      </section>
            {/* CONTACT */}
      <section
        id="contact"
        className="px-10 py-20 bg-black/30"
      >
        <h2 className="text-5xl font-bold text-center mb-16">
          Réserver votre place
        </h2>

        <div className="max-w-3xl mx-auto bg-white/10 p-10 rounded-3xl backdrop-blur-lg">

          {!success ? (

            <form
              className="flex flex-col gap-6"
              onSubmit={(e) => {
                e.preventDefault();
                setSuccess(true);
              }}
            >

              <input
                type="text"
                placeholder="Votre nom"
                className="p-4 rounded-xl bg-black/40 border border-purple-700 outline-none"
                required
              />

              <input
                type="email"
                placeholder="Votre email"
                className="p-4 rounded-xl bg-black/40 border border-purple-700 outline-none"
                required
              />

              <input
                type="tel"
                placeholder="Votre numéro WhatsApp"
                className="p-4 rounded-xl bg-black/40 border border-purple-700 outline-none"
                required
              />

              <button
                type="submit"
                className="bg-blue-500 py-4 rounded-2xl text-xl font-bold hover:bg-blue-600 transition"
              >
                Valider l'inscription
              </button>

            </form>

          ) : (

            <div className="text-center py-10">
              <h3 className="text-4xl font-bold text-green-400">
                ✅ Inscription envoyée !
              </h3>

              <p className="mt-6 text-gray-300 text-xl">
                Merci pour votre inscription à la masterclass.
              </p>
            </div>

          )}

        </div>
      </section>
    </main>
  );
}