"use client";

import { useState, useEffect } from "react";
import ContactForm from "./ContactForm";
import Image from "next/image";

export default function Home() {
  const [count, setCount] = useState(0);
  const [dark, setDark] = useState(false);
   
///////////////////
  // Եթե dark === true
//  body-ին տալիս ենք "dark" class

// Եթե false
// class-ը ջնջվում է

//  [dark] նշանակում է՝ effect-ը աշխատում է dark փոխվելու ժամանակ

/////////////////////////
  useEffect(() => {
    document.body.className = dark ? "dark" : "";
  }, [dark]);

  return (
    <main>
      {/* HERO */}
      <section id="home" className="hero">
        <Image 
        className="img"  src="/a.jpg" alt="image" width={1200} height={500}/>
        <div>
        <h1>Hello, I'm Developer </h1>
        <p>I build websites using Next 15 + React 19</p>

        <button onClick={() => setCount(count + 1)}>
          Likes  {count}
        </button> 

        <button onClick={() => setDark(!dark)} className="darkBtn">
          Toggle Dark Mode
        </button> 
        {/* Եթե dark = false → կդառնա true
Եթե true → false */}
</div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <h2>About Me</h2>
        <p>I am learning modern web development.</p>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <h2>My Projects</h2>
        <div className="projects">

          <div className="card">
            <Image 
            src='/b.jpg'
            alt="imagesb"
            width={200}
            height={150}
            />
          </div>
          <div className="card">Project 2</div>
          <div className="card">Project 3</div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <h2>Contact Me</h2>
        <ContactForm />
      </section>
    </main>
  );
}

