import React from "react";
import { Link, Links } from "react-router";

const PlantsCard = ({ data }) => {
  console.log(data);

  const visiblePlants = data.slice(0, 6);
  return (
    <div>
      <section className="space-y-5 gap-5 my-10 justify-center grid grid-cols-2">
        {visiblePlants.map((plants) => (
          <div className=" w-[550px] flex gap-4 justify-between items-center shadow-lg p-5 bg-[#F4F3F0] rounded-2xl">
            <figure className="w-[150px] p-5 shadow-2xl rounded-2xl">
              <img className="w-full" src={plants?.img} alt="plants" />
            </figure>
            <div className="">
              <h2 className="card-title text-2xl text-black">{plants?.name}</h2>
              <h2 className="font-medium text-black">
                Categorie: {plants?.category}
              </h2>
              <h2 className="font-medium text-black">
                Water Frequency: {plants?.plantsWater}
              </h2>
            </div>
            <div className="">
              <div className="flex flex-col gap-3">
                <Link to={`/plantdetails/${plants._id}`}>
                  <button className="btn btn-info">Details</button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </section>
      {data.length > 6 && (
        <button className="btn btn-info">
          <Link to="/allplants">View more</Link>
        </button>
      )}
    </div>
  );
};

export default PlantsCard;
