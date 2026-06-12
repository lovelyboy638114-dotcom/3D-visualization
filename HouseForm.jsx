import { useState } from "react";

function HouseForm({ setHouseData }) {
  const [formData, setFormData] = useState({
    plotWidth: "",
    plotLength: "",
    entrance: "North",
    floors: 1,

    hallWidth: "",
    hallLength: "",

    kitchenWidth: "",
    kitchenLength: "",
    kitchenDirection: "South-East",

    bedroomCount: 1,

    bedrooms: [
      {
        width: "",
        length: "",
        direction: "South-West",
        attachedBathroom: false,
      },
    ],
  });

  const handleBedroomChange = (
    index,
    field,
    value
  ) => {
    const updatedBedrooms = [...formData.bedrooms];

    updatedBedrooms[index][field] = value;

    setFormData({
      ...formData,
      bedrooms: updatedBedrooms,
    });
  };

  const handleBedroomCount = (count) => {
    const bedrooms = [];

    for (let i = 0; i < count; i++) {
      bedrooms.push({
        width: "",
        length: "",
        direction: "South-West",
        attachedBathroom: false,
      });
    }

    setFormData({
      ...formData,
      bedroomCount: count,
      bedrooms,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    setHouseData(formData);
  };

  return (
    <div
      style={{
        padding: "20px",
        width: "400px",
        overflowY: "auto",
      }}
    >
      <h2>House Planner</h2>

      <form onSubmit={handleSubmit}>
        {/* Plot Size */}

        <h3>Plot Details</h3>

        <input
          type="number"
          placeholder="Plot Width"
          value={formData.plotWidth}
          onChange={(e) =>
            setFormData({
              ...formData,
              plotWidth: e.target.value,
            })
          }
        />

        <br />
        <br />

        <input
          type="number"
          placeholder="Plot Length"
          value={formData.plotLength}
          onChange={(e) =>
            setFormData({
              ...formData,
              plotLength: e.target.value,
            })
          }
        />

        <br />
        <br />

        {/* Entrance */}

        <label>Entrance Direction</label>

        <br />

        <select
          value={formData.entrance}
          onChange={(e) =>
            setFormData({
              ...formData,
              entrance: e.target.value,
            })
          }
        >
          <option>North</option>
          <option>South</option>
          <option>East</option>
          <option>West</option>
        </select>

        <br />
        <br />

        {/* Floors */}

        <label>Floor Count</label>

        <br />

        <input
          type="number"
          min="1"
          value={formData.floors}
          onChange={(e) =>
            setFormData({
              ...formData,
              floors: Number(e.target.value),
            })
          }
        />

        <br />
        <br />

        {/* Hall */}

        <h3>Hall</h3>

        <input
          type="number"
          placeholder="Hall Width"
          value={formData.hallWidth}
          onChange={(e) =>
            setFormData({
              ...formData,
              hallWidth: e.target.value,
            })
          }
        />

        <br />
        <br />

        <input
          type="number"
          placeholder="Hall Length"
          value={formData.hallLength}
          onChange={(e) =>
            setFormData({
              ...formData,
              hallLength: e.target.value,
            })
          }
        />

        <br />
        <br />

        {/* Kitchen */}

        <h3>Kitchen</h3>

        <input
          type="number"
          placeholder="Kitchen Width"
          value={formData.kitchenWidth}
          onChange={(e) =>
            setFormData({
              ...formData,
              kitchenWidth: e.target.value,
            })
          }
        />

        <br />
        <br />

        <input
          type="number"
          placeholder="Kitchen Length"
          value={formData.kitchenLength}
          onChange={(e) =>
            setFormData({
              ...formData,
              kitchenLength: e.target.value,
            })
          }
        />

        <br />
        <br />

        <label>Kitchen Direction</label>

        <br />

        <select
          value={formData.kitchenDirection}
          onChange={(e) =>
            setFormData({
              ...formData,
              kitchenDirection: e.target.value,
            })
          }
        >
          <option>North-East</option>
          <option>North-West</option>
          <option>South-East</option>
          <option>South-West</option>
        </select>

        <br />
        <br />

        {/* Bedrooms */}

        <h3>Bedrooms</h3>

        <label>Bedroom Count</label>

        <br />

        <input
          type="number"
          min="1"
          value={formData.bedroomCount}
          onChange={(e) =>
            handleBedroomCount(
              Number(e.target.value)
            )
          }
        />

        <br />
        <br />

        {formData.bedrooms.map(
          (bedroom, index) => (
            <div
              key={index}
              style={{
                border: "1px solid gray",
                padding: "10px",
                marginBottom: "10px",
              }}
            >
              <h4>
                Bedroom {index + 1}
              </h4>

              <input
                type="number"
                placeholder="Width"
                value={bedroom.width}
                onChange={(e) =>
                  handleBedroomChange(
                    index,
                    "width",
                    e.target.value
                  )
                }
              />

              <br />
              <br />

              <input
                type="number"
                placeholder="Length"
                value={bedroom.length}
                onChange={(e) =>
                  handleBedroomChange(
                    index,
                    "length",
                    e.target.value
                  )
                }
              />

              <br />
              <br />

              <select
                value={bedroom.direction}
                onChange={(e) =>
                  handleBedroomChange(
                    index,
                    "direction",
                    e.target.value
                  )
                }
              >
                <option>
                  North-East
                </option>
                <option>
                  North-West
                </option>
                <option>
                  South-East
                </option>
                <option>
                  South-West
                </option>
              </select>

              <br />
              <br />

              <label>
                <input
                  type="checkbox"
                  checked={
                    bedroom.attachedBathroom
                  }
                  onChange={(e) =>
                    handleBedroomChange(
                      index,
                      "attachedBathroom",
                      e.target.checked
                    )
                  }
                />

                Attached Bathroom
              </label>
            </div>
          )
        )}

        <button type="submit">
          Generate 3D House
        </button>
      </form>
    </div>
  );
}

export default HouseForm;