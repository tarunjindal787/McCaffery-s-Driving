"use client";

import dynamic from "next/dynamic";

const ScenarioExperience = dynamic(() => import("./ScenarioExperience"), {
  ssr: false,
  loading: () => (
    <div className="flex h-screen w-full items-center justify-center bg-navy-deep">
      <p className="text-sm text-paper/40">Loading Drive Ready&hellip;</p>
    </div>
  ),
});

export default function ScenarioExperienceLoader() {
  return <ScenarioExperience />;
}
