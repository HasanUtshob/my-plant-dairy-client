import React from "react";
import PlantsCard from "./PlantsCard";

const NewPlant = ({ data }) => {
  return (
    <div>
      <section className="w-10/12 mx-auto text-center bg-base-300 shadow-2xl rounded-2xl  p-10 space-y-2">
        <h6 className="text-sm text-gray-600 ">---New Plants---</h6>
        <h1 className="text-6xl font-bold animate-bounce">Our Plants</h1>
        <p className="text-gray-700 font-bold ">Healthy Roots, Happy Life.</p>
      </section>
      <section>
        <PlantsCard data={data}></PlantsCard>
      </section>
    </div>
  );
};

export default NewPlant;
