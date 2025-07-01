import React, { use, useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import Loading from "./Loading";

const Allplants = () => {
  const { loading, setloading } = use(AuthContext);
  const data = useLoaderData();
  const [Plants, setPlants] = useState(data);
  const plantsArray = Array.isArray(Plants) ? Plants : [];
  useEffect(() => {
    setPlants(data);
    setloading(false);
  }, [data, setloading]);

  if (loading) {
    return (
      <>
        <Loading></Loading>
      </>
    );
  }

  return (
    <div className="w-11/12 md:w-10/12 mx-auto">
      {/* Header */}
      <section className="text-center mt-10 mb-6">
        <h1 className="text-3xl md:text-4xl font-bold">All Plants</h1>
      </section>

      {/* Plant Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {plantsArray?.map((plant) => (
          <div
            key={plant._id}
            className="w-full mx-auto flex flex-col md:flex-row gap-4 items-center shadow-lg p-5 bg-[#F4F3F0] rounded-2xl"
          >
            {/* Image */}
            <figure className="w-full md:w-[150px]">
              <img
                className="w-full h-[200px] object-cover rounded-xl"
                src={plant?.img}
                alt="plants"
              />
            </figure>

            {/* Info */}
            <div className="flex-1 space-y-1 text-center md:text-left text-black">
              <h2 className="text-xl font-semibold">{plant?.name}</h2>
              <p className="text-sm font-medium">Category: {plant?.category}</p>
              <p className="text-sm font-medium">
                Water Frequency: {plant?.plantsWater}
              </p>
            </div>

            {/* Button */}
            <div className="mt-3 md:mt-0">
              <Link to={`/plantdetails/${plant._id}`}>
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
