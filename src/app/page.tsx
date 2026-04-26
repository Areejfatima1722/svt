"use client";
import { useState } from "react";

export default function Page() {
  const [page, setPage] = useState("home");

  const img = {
    home: "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2",
    about: "https://images.unsplash.com/photo-1515165562835-c3b8c0e5f4c9",
    contact: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
    tickets: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30",
  };

  const Section = ({ title, text, image }: any) => (
    <div className="p-6 text-center">
      <img src={image} className="w-80 h-52 mx-auto rounded-lg shadow mb-4 object-cover"/>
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
    <div className="min-h-screen bg-gray-100">
      <nav className="flex justify-between p-4 bg-black text-white">
        <h1>SEVENTEEN Concert</h1>
        <div className="flex gap-6">
          <button onClick={()=>setPage("home")}>Home</button>
          <button onClick={()=>setPage("tickets")}>Tickets</button>
          <button onClick={()=>setPage("about")}>About</button>
          <button onClick={()=>setPage("contact")}>Contact</button>
        </div>
      </nav>

      {page==="home" && (
        <div className="h-[60vh] flex items-center justify-center text-white bg-cover"
          style={{backgroundImage:`url(${img.home})`}}>
          <h1 className="text-4xl font-bold">SEVENTEEN Live Concert</h1>
        </div>
      )}

      {page==="tickets" && <Tickets />}
      {page==="about" && <Section title="About Concert" text="Experience SEVENTEEN live performance." image={img.about}/>}
      {page==="contact" && <Section title="Contact" text="Email: concert@gmail.com" image={img.contact}/>}

      <footer className="text-center p-4 bg-black text-white">© 2026</footer>
    </div>
  );
}