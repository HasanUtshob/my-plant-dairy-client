import React from "react";
import { useLoaderData } from "react-router";
import SinglePlantCard from "./SinglePlantCard";

const PlantDetails = () => {
  const data = useLoaderData();
  // console.log(data);
  return (
    <div className="">
      <SinglePlantCard data={data}></SinglePlantCard>
    </div>
  );
};

export default PlantDetails;
