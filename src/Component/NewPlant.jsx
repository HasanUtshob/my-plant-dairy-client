import React from "react";
import PlantsCard from "./PlantsCard";

const NewPlant = ({ data }) => {
  return (
    <div>
      <section className="w-11/12 max-w-5xl mx-auto text-center bg-base-300 shadow-2xl rounded-2xl p-6 sm:p-10 space-y-2">
        <h6 className="text-xs sm:text-sm text-gray-600">---New Plants---</h6>
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold animate-bounce">
          Our Plants
        </h1>
        <p className="text-gray-700 font-semibold text-sm sm:text-base">
          Healthy Roots, Happy Life.
        </p>
      </section>
      <section>
        <PlantsCard data={data}></PlantsCard>
      </section>
    </div>
  );
};

export default NewPlant;
