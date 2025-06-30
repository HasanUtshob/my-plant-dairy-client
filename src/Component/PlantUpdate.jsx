import React, { use } from "react";
import { useLoaderData } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import Swal from "sweetalert2";

const PlantUpdate = () => {
  const data = useLoaderData();
  const { setUserdata } = use(AuthContext);
  const {
    _id,
    name,
    img,
    lastWaterDate,
    NextWaterDate,
    plantsWater,
    plantsCare,
    category,
    Description,
  } = data;
  const handleUpdatePlants = (e) => {
    e.preventDefault();
    const form = e.target;
    const Plant = new FormData(form);
    const updatePlant = Object.fromEntries(Plant.entries());

    // send database
    fetch(`http://localhost:3000/plantupdate/${_id}`, {
      method: "PUT",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(updatePlant),
    })
      .then((res) => res.json())
      .then((data) => {
        setUserdata(data);

        if (data.modifiedCount) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Plant has been Updated.",
            showConfirmButton: false,
            timer: 1500,
          });
        }
      });
  };
  return (
    <section className="w-10/12 mx-auto my-24 p-24 bg-[#F4F3F0]">
      <div className="  text-center space-y-2 p-5">
        <h1 className="text-4xl font-bold">Update Our Plant</h1>
        <p>
          Planting a tree is one of the simplest yet most powerful acts to help
          the environment. Trees provide oxygen, improve air quality, support
          wildlife, and fight climate change. Whether its in a pot or garden,
          planting connects us with nature and creates a greener, healthier, and
          more beautiful world.
        </p>
      </div>
      <div className="">
        <form onSubmit={handleUpdatePlants}>
          <div className="grid grid-cols-2 gap-4">
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
              <label className="label font-bold">Plant Name</label>
              <input
                type="text"
                className="input w-full"
                name="name"
                defaultValue={name}
                placeholder="Name of Plant"
              />
            </fieldset>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4 my-2">
              <label className="label font-bold">Photo Url</label>
              <input
                type="url"
                required
                placeholder="https://"
                name="img"
                defaultValue={img}
                className="w-full py-2 input"
                pattern="^(https?://)?([a-zA-Z0-9]([a-zA-Z0-9\-].*[a-zA-Z0-9])?\.)+[a-zA-Z].*$"
                title="Must be valid URL"
              />
            </fieldset>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
              <label className="label font-bold">Last Watered Date</label>
              <input
                className="border rounded-lg px-3 py-2 mt-1 mb-5 text-sm w-full  text-black focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                type="date"
                id="lastWaterDate"
                name="lastWaterDate"
                defaultValue={lastWaterDate}
              />
            </fieldset>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
              <label className="label font-bold">Next Watered Date</label>
              <input
                className="border rounded-lg px-3 py-2 mt-1 mb-5 text-sm w-full  text-black focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                type="date"
                id="NextWaterDate"
                name="NextWaterDate"
                defaultValue={NextWaterDate}
              />
            </fieldset>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
              <label className="label font-bold"> Watering Frequency</label>
              <select
                className="border rounded-lg px-3 py-2 mt-1 mb-5 text-sm w-full text-black focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                id="plantsWater"
                name="plantsWater"
                defaultValue={plantsWater}
              >
                <option value="daily">Daily</option>
                <option value="every 2 days">Every 2 Days</option>
                <option value="every 3 days">Every 3 days</option>
                <option value="When soil is dry">When soil is Dry </option>
              </select>
            </fieldset>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
              <label className="label font-bold">Care Level</label>
              <select
                className="border rounded-lg px-3 py-2 mt-1 mb-5 text-sm w-full text-black focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                id="plantsCare"
                name="plantsCare"
                defaultValue={plantsCare}
              >
                <option value="easy">Easy</option>
                <option value="moderate">Moderate</option>
                <option value="difficult">Difficult</option>
              </select>
            </fieldset>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
              <label className="label font-bold">Health Status</label>
              <select
                className="border rounded-lg px-3 py-2 mt-1 mb-5 text-sm w-full text-black focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                id="HealthStatus"
                name="HealthStatus"
              >
                <option value="easy">Very Good</option>
                <option value="moderate">Medium</option>
                <option value="difficult">Very Bad</option>
              </select>
            </fieldset>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
              <label className="label font-bold">Category</label>
              <select
                className="border rounded-lg px-3 py-2 mt-1 mb-5 text-sm w-full text-black focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                id="category"
                name="category"
                defaultValue={category}
              >
                <option value="Succulents 🌵">Succulents 🌵</option>
                <option value="Ferns 🌿">Ferns 🌿</option>
                <option value="Flowering Plants 🌸">Flowering Plants 🌸</option>
                <option value="Herbs 🌱">Herbs 🌱</option>
                <option value="Climbers & Creepers 🍇">
                  Climbers & Creepers 🍇
                </option>
              </select>
            </fieldset>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
              <label className="label font-bold">Description</label>
              <input
                type="text"
                name="Description"
                defaultValue={Description}
                className="input w-full textarea"
                placeholder="Enter Plant details"
              />
            </fieldset>
          </div>

          <button className="btn btn-block" type="submit">
            Submit
          </button>
        </form>
      </div>
    </section>
  );
};

export default PlantUpdate;
