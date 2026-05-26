"use client";

import { useEffect, useState } from "react";

import { db } from "@/firebase";

import {
  collection,
  getDocs,
} from "firebase/firestore";

export default function Admin() {

  const [users, setUsers] = useState([]);

  useEffect(() => {

    const fetchUsers = async () => {

      const querySnapshot = await getDocs(
        collection(db, "utilisateurs")
      );

      const data = [];

      querySnapshot.forEach((doc) => {

        data.push({
          id: doc.id,
          ...doc.data(),
        });

      });

      setUsers(data);

    };

    fetchUsers();

  }, []);

  return (

    <main className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold text-blue-400 mb-10">
        Administration
      </h1>

      <div className="space-y-6">

        {users.map((user) => (

          <div
            key={user.id}
            className="bg-white/10 p-6 rounded-2xl"
          >

            <h2 className="text-2xl font-bold">
              {user.nom}
            </h2>

            <p>Email : {user.email}</p>

            <p>Téléphone : {user.telephone}</p>

            <p>Plateforme : {user.plateforme}</p>

            <p>
              Matricule :
              {" "}
              {user.matricule}
            </p>

          </div>

        ))}

      </div>

    </main>

  );

}