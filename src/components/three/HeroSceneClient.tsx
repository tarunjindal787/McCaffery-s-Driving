"use client";

import dynamic from "next/dynamic";
import HeroStatic from "./HeroStatic";

const HeroSceneInner = dynamic(() => import("./HeroSceneInner"), {
  ssr: false,
  loading: () => <HeroStatic />,
});

export default function HeroSceneClient() {
  return <HeroSceneInner />;
}
