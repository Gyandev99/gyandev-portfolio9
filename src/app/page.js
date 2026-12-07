"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/site.config";
import Scene3D from "@/components/canvas/Scene3D";
import HudOverlay from "@/components/hud/HudOverlay";

export default function Home() {
  const [currentTheme, setCurrentTheme] = useState(siteConfig.activeTheme);
  const [currentFont, setCurrentFont] = useState(siteConfig.activeFont);
  const [activeStationId, setActiveStationId] = useState("home");
  const [selectedProject, setSelectedProject] = useState(null);
  const [compassAngle, setCompassAngle] = useState(0);

  const activeStation =
    siteConfig.stations.find((s) => s.id === activeStationId) || siteConfig.stations[0];

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#070709] text-white select-none">
      <Scene3D
        currentTheme={currentTheme}
        activeStation={activeStation}
        onSelectStation={(id) => setActiveStationId(id)}
        onSelectProject={(proj) => setSelectedProject(proj)}
        onPointerAngle={(deg) => setCompassAngle(deg)}
      />

      <HudOverlay
        currentTheme={currentTheme}
        onSelectTheme={(key) => setCurrentTheme(key)}
        currentFont={currentFont}
        onSelectFont={(fKey) => setCurrentFont(fKey)}
        activeStation={activeStation}
        onSelectStation={(id) => setActiveStationId(id)}
        selectedProject={selectedProject}
        onCloseProject={() => setSelectedProject(null)}
        compassAngle={compassAngle}
      />
    </main>
  );
}