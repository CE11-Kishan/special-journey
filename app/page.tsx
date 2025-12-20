'use client';

import { Welcome , Navbar, Dock } from "@/src/components";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Welcome />
      <Dock />
    </main>
  );
}
