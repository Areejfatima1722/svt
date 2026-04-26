"use client";
import { useState } from "react";

export default function Page() {
  const [page, setPage] = useState("home");

  const img = {
    home: "home.jpg",
    about: "about.jpg",
    contact: "contact.jpg",
    tickets: "tickets.jpg",
  };

  const Section = ({ title, text, image }: any) => (
    <div className="p-6 text-center">
      <img
        src={image}
        className="w-80 h-52 mx-auto rounded-lg shadow mb-4 object-cover"
      />
      <h2 className="text-2xl font-bold">{title}</h2>
      <p className="text-gray-600">{text}</p>
    </div>
  );

  const Tickets = () => (
    <div className="p-6 grid md:grid-cols-3 gap-4">
      {[
        { type: "VIP", price: "$200", seat: "Front Row" },
        { type: "Premium", price: "$120", seat: "Middle" },
        { type: "Standard", price: "$60", seat: "Back" },
      ].map((t, i) => (
        <div key={i} className="border p-4 rounded shadow text-center">
          <h3 className="text-xl font-bold">{t.type}</h3>
          <p>{t.seat}</p>
          <p className="text-blue-600 font-bold">{t.price}</p>
          <button className="mt-2 bg-blue-500 text-white px-3 py-1 rounded">
            Buy Ticket
          </button>
        </div>
      ))}
    </div>
  );

  return (
    // ✅ IMPORTANT: flex column + min-h-screen
    <div className="min-h-screen flex flex-col bg-gray-100">

      <nav className="flex justify-between p-4 bg-black text-white">
        <h1>SEVENTEEN Concert</h1>
        <div className="flex gap-6">
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("tickets")}>Tickets</button>
          <button onClick={() => setPage("about")}>About</button>
          <button onClick={() => setPage("contact")}>Contact</button>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div className="flex-1">
        {page === "home" && (
          <div
            className="h-[60vh] flex items-middel justify-upper text-shadow-blue-50 bg-midnight bg-cover bg-center"
            style={{ backgroundImage: `url(${img.home})` }}
          >
            <h1 className="text-4xl font-bold">
              SEVENTEEN Live Concert
            </h1>
          </div>
        )}

        {page === "tickets" && <Tickets />}

        {page === "about" && (
          <Section
            title="About Concert"
            text="Experience SEVENTEEN live performance."
            image={img.about}
          />
        )}

        {page === "contact" && (
          <Section
            title="Contact"
            text="Email: concert@gmail.com"
            image={img.contact}
          />
        )}
      </div>

      {/* ✅ FIXED FOOTER (NOW ALWAYS BOTTOM) */}
      <footer className="bg-black text-white text-center p-4 mt-auto">
        © 2026 SEVENTEEN Concert
      </footer>
    </div>
  );
}