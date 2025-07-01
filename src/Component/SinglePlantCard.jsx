import React from "react";

const SinglePlantCard = ({ data }) => {
  return (
    <div className="flex items-center justify-center px-4 md:px-0">
      <section className="p-6 md:p-12 lg:p-24 bg-white rounded-xl shadow-lg w-full max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center gap-8 bg-[#F4F3F0] p-5 rounded-2xl">
          {/* Image */}
          <figure className="w-full lg:w-[250px]">
            <img
              className="w-full h-[250px] md:h-[300px] object-cover rounded-2xl shadow-2xl"
              src={data.img}
              alt={data.name}
            />
          </figure>

          {/* Text Info */}
          <div className="text-gray-700 space-y-2 w-full">
            <h2 className="text-2xl md:text-3xl font-bold">{data.name}</h2>
            <p className="font-medium">Category: {data.category}</p>
            <p className="font-medium">Plant Water: {data.plantsWater}</p>
            <p className="font-medium">Plant Care: {data.plantsCare}</p>
            <p className="font-medium">Last Water Date: {data.lastWaterDate}</p>
            <p className="font-medium">
              Next Water Date: {data.NextWaterDate || "N/A"}
            </p>
            <p>
              <span className="font-semibold">Description:</span>{" "}
              {data.Description}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SinglePlantCard;
