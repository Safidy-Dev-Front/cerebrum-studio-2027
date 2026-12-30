"use client";

import dynamic from "next/dynamic";

// La scène 3D est chargée uniquement côté navigateur, après le reste de la page
const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });

export default function HeroScene() {
  return <HeroCanvas />;
}
