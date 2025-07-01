import React, { use, useEffect, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import Swal from "sweetalert2";

const Addplants = () => {
  const { user } = use(AuthContext);
  const [Userdata, setUserdata] = useState(null);
  // console.log(Userdata);

  useEffect(() => {
    if (!user?.email || Userdata) return;
    const encodedEmail = encodeURIComponent(user.email);
    fetch(`https://plant-tracker-server-five.vercel.app/users/${encodedEmail}`)
      .then((res) => res.json())
      .then((data) => setUserdata(data));
  }, [user?.email, Userdata]);

  const handlePlants = (e) => {
    e.preventDefault();
    const form = e.target;
    const Plant = new FormData(form);
    const newPlant = Object.fromEntries(Plant.entries());
    // console.log(newPlant);

    // send Data our Database

    fetch("https://plant-tracker-server-five.vercel.app/plants", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newPlant),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Plant Added Succesfully",
            showConfirmButton: false,
            timer: 1500,
          });
        }
      });
  };

  return (
    // <section className="w-10/12 mx-auto my-24 p-24 bg-[#F4F3F0]">
    //   <div className="text-center space-y-2 p-5">
    //     <h1 className="text-4xl font-bold">Add New Plant</h1>
    //     <p>
    //       Planting a tree is one of the simplest yet most powerful acts to help
    //       the environment. Trees provide oxygen, improve air quality, support
    //       wildlife, and fight climate change. Whether its in a pot or garden,
    //       planting connects us with nature and creates a greener, healthier, and
    //       more beautiful world.
    //     </p>
    //   </div>
    //   <div className="">
    //     <form onSubmit={handlePlants}>
    //       <div className="grid grid-cols-2 gap-4">
    //         <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
    //           <label className="label font-bold">Plant Name</label>
    //           <input
    //             type="text"
    //             className="input w-full"
    //             name="name"
    //             placeholder="Name of Plant"
    //           />
    //         </fieldset>
    //         <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4 my-2">
    //           <label className="label font-bold">Photo Url</label>
    //           <input
    //             type="url"
    //             required
    //             placeholder="https://"
    //             name="img"
    //             className="w-full py-2 input"
    //             pattern="^(https?://)?([a-zA-Z0-9]([a-zA-Z0-9\-].*[a-zA-Z0-9])?\.)+[a-zA-Z].*$"
    //             title="Must be valid URL"
    //           />
    //         </fieldset>
    //         <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
    //           <label className="label font-bold">Last Watered Date</label>
    //           <input
    //             className="border rounded-lg px-3 py-2 mt-1 mb-5 text-sm w-full  text-black focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
    //             type="date"
    //             id="lastWaterDate"
    //             name="lastWaterDate"
    //           />
    //         </fieldset>
    //         <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
    //           <label className="label font-bold">Next Watered Date</label>
    //           <input
    //             className="border rounded-lg px-3 py-2 mt-1 mb-5 text-sm w-full  text-black focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
    //             type="date"
    //             id="NextWaterDate"
    //             name="NextWaterDate"
    //           />
    //         </fieldset>
    //         <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
    //           <label className="label font-bold"> Watering Frequency</label>
    //           <select
    //             className="border rounded-lg px-3 py-2 mt-1 mb-5 text-sm w-full text-black focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
    //             id="plantsWater"
    //             name="plantsWater"
    //           >
    //             <option value="daily">Daily</option>
    //             <option value="every 2 days">Every 2 Days</option>
    //             <option value="every 3 days">Every 3 days</option>
    //             <option value="When soil is dry">When soil is Dry </option>
    //           </select>
    //         </fieldset>
    //         <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
    //           <label className="label font-bold">Care Level</label>
    //           <select
    //             className="border rounded-lg px-3 py-2 mt-1 mb-5 text-sm w-full text-black focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
    //             id="plantsCare"
    //             name="plantsCare"
    //           >
    //             <option value="easy">Easy</option>
    //             <option value="moderate">Moderate</option>
    //             <option value="difficult">Difficult</option>
    //           </select>
    //         </fieldset>
    //         <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
    //           <label className="label font-bold">Health Status</label>
    //           <select
    //             className="border rounded-lg px-3 py-2 mt-1 mb-5 text-sm w-full text-black focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
    //             id="HealthStatus"
    //             name="HealthStatus"
    //           >
    //             <option value="easy">Very Good</option>
    //             <option value="moderate">Medium</option>
    //             <option value="difficult">Very Bad</option>
    //           </select>
    //         </fieldset>
    //         <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
    //           <label className="label font-bold">Category</label>
    //           <select
    //             className="border rounded-lg px-3 py-2 mt-1 mb-5 text-sm w-full text-black focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
    //             id="category"
    //             name="category"
    //           >
    //             <option value="Succulents 🌵">Succulents 🌵</option>
    //             <option value="Ferns 🌿">Ferns 🌿</option>
    //             <option value="Flowering Plants 🌸">Flowering Plants 🌸</option>
    //             <option value="Herbs 🌱">Herbs 🌱</option>
    //             <option value="🍋 Fruit Plants">🍋 Fruit Plants</option>
    //             <option value="Climbers & Creepers 🍇">
    //               Climbers & Creepers 🍇
    //             </option>
    //           </select>
    //         </fieldset>
    //         <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
    //           <label className="label font-bold">Description</label>
    //           <input
    //             type="text"
    //             name="Description"
    //             className="input w-full textarea"
    //             placeholder="Enter Plant details"
    //           />
    //         </fieldset>
    //         <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
    //           <label className="label font-bold">User Name</label>
    //           <input
    //             type="text"
    //             className="input w-full"
    //             name="Username"
    //             value={Userdata?.name}
    //             placeholder="Name Of User"
    //           />
    //         </fieldset>
    //         <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
    //           <label className="label font-bold">User Email</label>
    //           <input
    //             type="email"
    //             className="input w-full"
    //             name="email"
    //             value={Userdata?.email}
    //             placeholder="User Email"
    //           />
    //         </fieldset>
    //       </div>

    //       <button className="btn btn-block my-5" type="submit">
    //         Submit
    //       </button>
    //     </form>
    //   </div>
    // </section>
    <section className="w-11/12 max-w-6xl mx-auto my-24 p-6 md:p-24 bg-[#F4F3F0] rounded-xl">
      <div className="text-center space-y-4 mb-10">
        <h1 className="text-3xl md:text-4xl font-bold">Add New Plant</h1>
        <p className="text-sm md:text-base text-gray-700">
          Planting a tree is one of the simplest yet most powerful acts to help
          the environment. Trees provide oxygen, improve air quality, support
          wildlife, and fight climate change. Whether it's in a pot or garden,
          planting connects us with nature and creates a greener, healthier, and
          more beautiful world.
        </p>
      </div>

      <form onSubmit={handlePlants}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 1 */}
          <fieldset className="bg-base-200 border border-base-300 rounded-lg p-4">
            <label className="label font-bold">Plant Name</label>
            <input
              type="text"
              className="input input-bordered w-full"
              name="name"
              placeholder="Name of Plant"
            />
          </fieldset>

          {/* 2 */}
          <fieldset className="bg-base-200 border border-base-300 rounded-lg p-4">
            <label className="label font-bold">Photo URL</label>
            <input
              type="url"
              required
              placeholder="https://"
              name="img"
              className="input input-bordered w-full"
              pattern="^(https?://)?([a-zA-Z0-9]([a-zA-Z0-9\-].*[a-zA-Z0-9])?\.)+[a-zA-Z].*$"
              title="Must be valid URL"
            />
          </fieldset>

          {/* 3 */}
          <fieldset className="bg-base-200 border border-base-300 rounded-lg p-4">
            <label className="label font-bold">Last Watered Date</label>
            <input
              type="date"
              name="lastWaterDate"
              className="input input-bordered w-full"
            />
          </fieldset>

          {/* 4 */}
          <fieldset className="bg-base-200 border border-base-300 rounded-lg p-4">
            <label className="label font-bold">Next Watered Date</label>
            <input
              type="date"
              name="NextWaterDate"
              className="input input-bordered w-full"
            />
          </fieldset>

          {/* 5 */}
          <fieldset className="bg-base-200 border border-base-300 rounded-lg p-4">
            <label className="label font-bold">Watering Frequency</label>
            <select
              name="plantsWater"
              className="select select-bordered w-full"
            >
              <option value="daily">Daily</option>
              <option value="every 2 days">Every 2 Days</option>
              <option value="every 3 days">Every 3 Days</option>
              <option value="When soil is dry">When soil is Dry</option>
            </select>
          </fieldset>

          {/* 6 */}
          <fieldset className="bg-base-200 border border-base-300 rounded-lg p-4">
            <label className="label font-bold">Care Level</label>
            <select name="plantsCare" className="select select-bordered w-full">
              <option value="easy">Easy</option>
              <option value="moderate">Moderate</option>
              <option value="difficult">Difficult</option>
            </select>
          </fieldset>

          {/* 7 */}
          <fieldset className="bg-base-200 border border-base-300 rounded-lg p-4">
            <label className="label font-bold">Health Status</label>
            <select
              name="HealthStatus"
              className="select select-bordered w-full"
            >
              <option value="easy">Very Good</option>
              <option value="moderate">Medium</option>
              <option value="difficult">Very Bad</option>
            </select>
          </fieldset>

          {/* 8 */}
          <fieldset className="bg-base-200 border border-base-300 rounded-lg p-4">
            <label className="label font-bold">Category</label>
            <select name="category" className="select select-bordered w-full">
              <option value="Succulents 🌵">Succulents 🌵</option>
              <option value="Ferns 🌿">Ferns 🌿</option>
              <option value="Flowering Plants 🌸">Flowering Plants 🌸</option>
              <option value="Herbs 🌱">Herbs 🌱</option>
              <option value="🍋 Fruit Plants">🍋 Fruit Plants</option>
              <option value="Climbers & Creepers 🍇">
                Climbers & Creepers 🍇
              </option>
            </select>
          </fieldset>

          {/* 9 */}
          <fieldset className="bg-base-200 border border-base-300 rounded-lg p-4 md:col-span-2">
            <label className="label font-bold">Description</label>
            <textarea
              name="Description"
              className="textarea textarea-bordered w-full"
              placeholder="Enter plant details"
            ></textarea>
          </fieldset>

          {/* 10 */}
          <fieldset className="bg-base-200 border border-base-300 rounded-lg p-4">
            <label className="label font-bold">User Name</label>
            <input
              type="text"
              className="input input-bordered w-full"
              name="Username"
              value={Userdata?.name}
              placeholder="Name of User"
            />
          </fieldset>

          {/* 11 */}
          <fieldset className="bg-base-200 border border-base-300 rounded-lg p-4">
            <label className="label font-bold">User Email</label>
            <input
              type="email"
              className="input input-bordered w-full"
              name="email"
              value={Userdata?.email}
              placeholder="User Email"
            />
          </fieldset>
        </div>

        <button className="btn btn-primary btn-block mt-8" type="submit">
          Submit
        </button>
      </form>
    </section>
  );
};

export default Addplants;
