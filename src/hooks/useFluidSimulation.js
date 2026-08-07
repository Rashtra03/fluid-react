import { useEffect, useRef } from "react";
import * as THREE from "three";
import { FluidSimulation } from "../lib/FluidSimulation.js";

const DEFAULT_CONFIG = {
  simResolution: 256,
  dyeResolution: 1024,
  curl: 30,
  pressureIterations: 50,
  velocityDissipation: 0.97,
  dyeDissipation: 0.96,
  splatRadius: 0.35,
  forceStrength: 10.0,
  pressureDecay: 0.8,
  threshold: 0.15,
  edgeSoftness: 0.02,
  inkColor: new THREE.Color(1, 1, 1),
};

export function useFluidSimulation(canvasRef, config = DEFAULT_CONFIG) {
  useEffect(() => {
    if (!canvasRef.current) return;

    const sim = new FluidSimulation(canvasRef.current, config);

    return () => {
      sim.destroy();
    };
  }, [canvasRef]);
}
