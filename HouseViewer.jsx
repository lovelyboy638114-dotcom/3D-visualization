import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Grid
} from "@react-three/drei";

import Room from "./Room";

function HouseViewer({ houseData }) {

  if (!houseData) {
    return (
      <div>
        Fill the form and click Generate
      </div>
    );
  }

  return (
    <Canvas
      camera={{
        position: [40, 30, 40],
        fov: 50
      }}
    >
      <ambientLight intensity={2} />

      <directionalLight
        position={[20, 20, 20]}
      />

      <OrbitControls />

      <Grid
        args={[100, 100]}
      />

      {/* Hall */}

      <Room
        width={
          Number(
            houseData.hallWidth
          ) || 20
        }
        length={
          Number(
            houseData.hallLength
          ) || 15
        }
        position={[0, 0, 0]}
        label="Hall"
      />

      {/* Kitchen */}

      <Room
        width={
          Number(
            houseData.kitchenWidth
          ) || 10
        }
        length={
          Number(
            houseData.kitchenLength
          ) || 10
        }
        position={[25, 0, 0]}
        label="Kitchen"
      />

      {/* Bedrooms */}

      {houseData.bedrooms.map(
        (bedroom, index) => (
          <Room
            key={index}
            width={
              Number(
                bedroom.width
              ) || 12
            }
            length={
              Number(
                bedroom.length
              ) || 12
            }
            position={[
              index * 20 - 20,
              0,
              25
            ]}
            label={`Bedroom ${
              index + 1
            }`}
          />
        )
      )}
    </Canvas>
  );
}

export default HouseViewer;