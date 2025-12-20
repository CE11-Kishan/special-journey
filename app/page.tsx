'use client';

import gsap from "gsap";
import { Draggable } from "gsap/dist/Draggable";
gsap.registerPlugin(Draggable);

import { Welcome, Navbar, Dock, Home, IntroScreen } from "@/src/components";
import { Contact, Finder, Image, Photos, Resume, Safari, Terminal, Text } from "@/src/windows";

export default function App() {
  return (
    <main>
      <IntroScreen />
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
      <Photos />
      
      <Home />
    </main>
  );
}
