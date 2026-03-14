"use client"
import { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");

  return (
    <>

    {/* Սա controlled input է։

value → state-ից է գալիս

onChange → state-ը թարմացնում է */}
      <input
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>Hello {name}</p>
    </>
  );
}