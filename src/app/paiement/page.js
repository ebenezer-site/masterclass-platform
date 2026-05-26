"use client";

import { useState } from "react";

import { db } from "@/firebase";

import {
  collection,
  addDoc,
} from "firebase/firestore";

export default function Paiement() {

  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [plateforme, setPlateforme] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
const matricule =
  "MASTER-" +
  Math.floor(
    10000 + Math.random() * 90000
  );

try {

  await addDoc(collection(db, "utilisateurs"), {

  matricule,

    nom,
    email,
    telephone,
    plateforme,

    date: new Date(),

  });

  alert("Inscription enregistrée avec succès !");

 localStorage.setItem("masterclassUser", nom);
 alert(
  "Votre matricule est : " + matricule
);

window.location.href = "/dashboard";

} catch (error) {

  console.log(error);

  alert("Erreur lors de l'inscription");

}
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center p-10">

      <div className="bg-white/10 p-10 rounded-3xl w-full max-w-2xl">

        <h1 className="text-5xl font-bold text-blue-400 mb-10 text-center">
          Paiement Masterclass
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          <input
            type="text"
            placeholder="Nom complet"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            className="w-full p-4 rounded-xl bg-black border border-purple-500"
            required
          />

          <input
            type="email"
            placeholder="Adresse Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-4 rounded-xl bg-black border border-purple-500"
            required
          />

          <input
            type="tel"
            placeholder="Numéro WhatsApp"
            value={telephone}
            onChange={(e) => setTelephone(e.target.value)}
            className="w-full p-4 rounded-xl bg-black border border-purple-500"
            required
          />

          <select
            value={plateforme}
            onChange={(e) => setPlateforme(e.target.value)}
            className="w-full p-4 rounded-xl bg-black border border-purple-500"
            required
          >
            <option value="">
              Choisir une plateforme
            </option>

            <option>YouTube</option>
            <option>Facebook</option>
            <option>Instagram</option>
            <option>TikTok</option>

          </select>

          <div className="bg-green-500/20 border border-green-500 p-6 rounded-2xl">

            <h2 className="text-3xl font-bold text-green-400">
              Prix : 5$
            </h2>

            <p className="mt-4 text-gray-300">
              Paiement Mobile Money sécurisé
            </p>

          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 py-4 rounded-2xl text-2xl font-bold hover:bg-blue-600 transition"
          >
            Continuer vers le paiement
          </button>

        </form>

      </div>

    </main>
  );
}