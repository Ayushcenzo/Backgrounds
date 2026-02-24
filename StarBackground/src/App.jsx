import { Canvas } from "@react-three/fiber";
import { DynamicStars } from "./components/DynamicStars";

export default function App() {
  return (
    <div className="relative w-screen h-screen">
      <div className="fixed inset-0 -z-10">
        <Canvas>
          <color attach="background" args={["#0b0f19"]} />
          <DynamicStars />
        </Canvas>
      </div>

      <div className="relative z-10">
      </div>
    </div>
  );
}