import { useRef } from "react";
import { useFluidSimulation } from "../hooks/useFluidSimulation.js";

export default function FluidCanvas() {
  const canvasRef = useRef(null);
  useFluidSimulation(canvasRef);

  return <canvas id="fluid" ref={canvasRef} />;
}
