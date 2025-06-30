// import React from "react";
// import { Link, useLoaderData } from "react-router";

// const Allplants = () => {
//   const data = useLoaderData();
//   // const handleDetails = (id) => {
//   //   console.log(id);
//   //   fetch(`http://localhost:5173//details/${id}`)
//   //     .then((res) => res.json())
//   //     .then((data) => console.log(data));
//   // };
//   return (
//     <div className="w-10/12 mx-auto">
//       <section className="space-y-5 gap-5 my-10 justify-center grid grid-cols-2">
//         {data.map((plants) => (
//           <div className=" w-[550px] flex gap-4 justify-between items-center shadow-lg p-5 bg-[#F4F3F0] rounded-2xl">
//             <figure className="w-[150px] p-5 shadow-2xl rounded-2xl">
//               <img className="w-full" src={plants?.img} alt="plants" />
//             </figure>
//             <div className="">
//               <h2 className="card-title text-2xl">{plants?.name}</h2>
//               <h2 className="font-medium">Categorie: {plants?.category}</h2>
//               <h2 className="font-medium">
//                 Water Frequency: {plants?.plantsWater}
//               </h2>
//             </div>
//             <div className="">
//               <div className="flex flex-col gap-3">
//                 <Link to={`/plantdetails/${plants._id}`}>
//                   <button
//                     // onClick={() => handleDetails(plants._id)}
//                     className="btn btn-info"
//                   >
//                     Details
//                   </button>
//                 </Link>
//               </div>
//             </div>
//           </div>
//         ))}
//       </section>
//     </div>
//   );
// };

// export default Allplants;

import React, { useState } from "react";
import { Link, useLoaderData } from "react-router"; // Fixed incorrect import

const Allplants = () => {
  const data = useLoaderData();
  const [sortType, setSortType] = useState("");

  // Create a copy of data and sort it based on selected sortType
  const sortedData = [...data].sort((a, b) => {
    if (sortType === "watering") {
      // Assuming "plantsWater" is like "Every 3 days"
      const getDays = (text) => {
        const match = text?.match(/\d+/);
        return match ? parseInt(match[0]) : 0;
      };
      return getDays(a.plantsWater) - getDays(b.plantsWater);
    } else if (sortType === "care") {
      // Assuming Care Level is one of: "Easy", "Moderate", "Difficult"
      const carePriority = { Easy: 1, Moderate: 2, Difficult: 3 };
      return (
        (carePriority[a.careLevel] || 0) - (carePriority[b.careLevel] || 0)
      );
    }
    return 0;
  });

  return (
    <div className="w-10/12 mx-auto my-8">
      {/* Sorting Dropdown */}
      <div className="flex justify-end mb-6">
        <select
          className="select select-bordered w-full max-w-xs"
          value={sortType}
          onChange={(e) => setSortType(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="watering">Next Watering Date</option>
          <option value="care">Care Level</option>
        </select>
      </div>

      {/* Plant Cards */}
      <section className="space-y-5 gap-5 justify-center grid grid-cols-2">
        {sortedData.map((plants) => (
          <div
            key={plants._id}
            className="w-[550px] flex gap-4 justify-between items-center shadow-lg p-5 bg-[#F4F3F0] rounded-2xl"
          >
            <figure className="w-[150px] p-5 shadow-2xl rounded-2xl">
              <img className="w-full" src={plants?.img} alt="plants" />
            </figure>
            <div>
              <h2 className="text-2xl font-bold">{plants?.name}</h2>
              <p className="font-medium">Category: {plants?.category}</p>
              <p className="font-medium">
                Water Frequency: {plants?.plantsWater}
              </p>
              <p className="font-medium">Care Level: {plants?.carelevel}</p>
            </div>
            <div>
              <Link to={`/plantdetails/${plants._id}`}>
                <button className="btn btn-info">Details</button>
              </Link>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Allplants;
