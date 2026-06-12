import { useState } from "react";

import HouseForm from "../components/HouseForm";
import HouseViewer from "../components/HouseViewer";

function Home() {

  const [houseData,
    setHouseData] = useState(null);

  return (
    <div
      style={{
        display: "flex",
        height: "100vh"
      }}
    >

      <HouseForm
        setHouseData={setHouseData}
      />

      <div
        style={{
          flex: 1
        }}
      >
        <HouseViewer
          houseData={houseData}
        />
      </div>

    </div>
  );
}

export default Home;