'use client';

import gsap from "gsap";
import { Draggable } from "gsap/dist/Draggable";
gsap.registerPlugin(Draggable);

import { Welcome, Navbar, Dock, Home } from "@/src/components";
import { Contact, Finder, Image, Resume, Safari, Terminal, Text } from "@/src/windows";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Welcome />
      <Dock />

      <Terminal />
      <Safari />
      <Resume />
      <Finder />
      <Text />
      <Image />
      <Contact />
      <Home />
    </main>
  );
}
