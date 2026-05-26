"use client";

import { useState } from "react";

export default function Connexion() {

  const [matricule, setMatricule] = useState("");

  const [telephone, setTelephone] = useState("");

  const handleLogin = (e) => {

    e.preventDefault();

    if (matricule && telephone) {

      localStorage.setItem(
        "masterclassUser",
        matricule
      );

      window.location.href = "/dashboard";

    } else {

      alert("Informations invalides");

    }

  };

  return (

    <main className="min-h-screen bg-black text-white flex items-center justify-center p-10">

      <div className="bg-white/10 p-10 rounded-3xl max-w-xl w-full">

        <h1 className="text-5xl font-bold text-center text-blue-400 mb-10">
          Connexion
        </h1>

        <form
          onSubmit={handleLogin}
          className="space-y-6"
        >

          <input
            type="text"
            placeholder="Votre matricule"
            value={matricule}
            onChange={(e) =>
              setMatricule(e.target.value)
            }
            className="w-full p-4 rounded-xl bg-black border border-purple-500"
            required
          />

          <input
            type="tel"
            placeholder="Votre téléphone"
            value={telephone}
            onChange={(e) =>
              setTelephone(e.target.value)
            }
            className="w-full p-4 rounded-xl bg-black border border-purple-500"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-500 py-4 rounded-2xl text-2xl font-bold hover:bg-blue-600 transition"
          >
            Se connecter
          </button>

        </form>

      </div>

    </main>

  );

}