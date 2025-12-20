'use client';
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
gsap.registerPlugin(Draggable);

import { Welcome , Navbar, Dock } from "@/src/components";
import { Contact, Finder, Image, Resume, Safari, Terminal, Text } from "@/src/windows";

export default function Home() {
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
    </main>
  );
}
