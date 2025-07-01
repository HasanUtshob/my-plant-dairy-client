import React from "react";
import { Link, Links } from "react-router";
import { Tooltip } from "react-tooltip";

const PlantsCard = ({ data }) => {
  // console.log(data);
  const plantsArray = Array.isArray(data) ? data : [];

  const visiblePlants = plantsArray.slice(0, 6);
  return (
    <div className="px-4 md:px-0">
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 my-10 justify-center">
        {visiblePlants.map((plant) => (
          <div
            key={plant._id}
            className="w-full md:w-[550px] mx-auto md:flex items-center gap-5 shadow-lg p-5 bg-[#F4F3F0] rounded-2xl"
          >
            {/* 🌿 Image */}
            <figure className="w-full md:w-[150px] mb-4 md:mb-0">
              <img
                className="w-full h-[200px] object-cover rounded-xl"
                src={plant?.img}
                alt={plant?.name}
              />
            </figure>

            {/* 🌱 Plant Info */}
            <div className="flex-1 space-y-1 text-black text-center md:text-left">
              <h2 className="text-xl font-semibold">{plant?.name}</h2>
              <p className="text-sm font-medium">Category: {plant?.category}</p>
              <p className="text-sm font-medium">
                Water Frequency: {plant?.plantsWater}
              </p>
            </div>

            {/* 🔘 Button */}
            <div className="mt-3 md:mt-0 flex justify-center md:block">
              <Link to={`/plantdetails/${plant._id}`}>
                <button className="btn btn-info">Details</button>
              </Link>
            </div>
          </div>
        ))}
      </section>

      {/* 🔗 View More Button */}
      {data.length > 6 && (
        <div className="text-center my-8">
          <Link to="/allplants" data-tooltip-id="my-tooltip">
            <button className="btn btn-info">View More</button>
          </Link>
          <Tooltip
            id="my-tooltip"
            place="top"
            content="Go to All Plant Page"
          ></Tooltip>
        </div>
      )}
    </div>
  );
};

export default PlantsCard;
