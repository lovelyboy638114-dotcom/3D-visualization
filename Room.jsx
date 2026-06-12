import { Text } from "@react-three/drei";

function Room({
  width,
  length,
  position,
  label
}) {
  const wallHeight = 4;
  const wallThickness = 0.2;

  return (
    <group position={position}>

      {/* Floor */}

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <planeGeometry
          args={[width, length]}
        />
        <meshStandardMaterial
          color="#d9d9d9"
        />
      </mesh>

      {/* Roof */}

      <mesh
        position={[
          0,
          wallHeight,
          0
        ]}
      >
        <boxGeometry
          args={[
            width,
            0.2,
            length
          ]}
        />
        <meshStandardMaterial
          color="#888"
        />
      </mesh>

      {/* Front Wall */}

      <mesh
        position={[
          0,
          wallHeight / 2,
          length / 2
        ]}
      >
        <boxGeometry
          args={[
            width,
            wallHeight,
            wallThickness
          ]}
        />
        <meshStandardMaterial
          color="#ffffff"
        />
      </mesh>

      {/* Back Wall */}

      <mesh
        position={[
          0,
          wallHeight / 2,
          -length / 2
        ]}
      >
        <boxGeometry
          args={[
            width,
            wallHeight,
            wallThickness
          ]}
        />
        <meshStandardMaterial
          color="#ffffff"
        />
      </mesh>

      {/* Left Wall */}

      <mesh
        position={[
          -width / 2,
          wallHeight / 2,
          0
        ]}
      >
        <boxGeometry
          args={[
            wallThickness,
            wallHeight,
            length
          ]}
        />
        <meshStandardMaterial
          color="#ffffff"
        />
      </mesh>

      {/* Right Wall */}

      <mesh
        position={[
          width / 2,
          wallHeight / 2,
          0
        ]}
      >
        <boxGeometry
          args={[
            wallThickness,
            wallHeight,
            length
          ]}
        />
        <meshStandardMaterial
          color="#ffffff"
        />
      </mesh>

      {/* Door */}

      <mesh
        position={[
          0,
          1,
          length / 2 + 0.15
        ]}
      >
        <boxGeometry
          args={[1.5, 2.2, 0.1]}
        />
        <meshStandardMaterial
          color="brown"
        />
      </mesh>

      {/* Window */}

      <mesh
        position={[
          width / 2 + 0.1,
          2,
          0
        ]}
      >
        <boxGeometry
          args={[0.1, 1.5, 2]}
        />
        <meshStandardMaterial
          color="skyblue"
        />
      </mesh>

      {/* Room Label */}

      <Text
        position={[
          0,
          wallHeight + 1,
          0
        ]}
        fontSize={0.8}
        color="black"
      >
        {label}
      </Text>

    </group>
  );
}

export default Room;