import React from "react";

const SinglePlantCard = ({ data }) => {
  return (
    <div className="flex items-center justify-center">
      <section className=" p-24 gap-10 bg-white rounded-xl shadow-lg flex  justify-center">
        <div className="flex p-5 items-center gap-10 bg-[#F4F3F0]  rounded-2xl">
          <figure className="w-150 rounded-4xl p-5 shadow-2xl">
            <img className="w-full rounded-4xl" src={data.img} alt="" />
          </figure>
          <div className="text-gray-600 space-y-2">
            <h2 className="card-title text-2xl">{data.name}</h2>
            <h2 className="font-medium">Category: {data.category}</h2>
            <h2 className="font-medium">Plant Water: {data.plantsWater}</h2>
            <h2 className="font-medium">Plant Care: {data.plantsCare}</h2>
            <h2 className="font-medium">
              Last Water Date: {data.lastWaterDate}
            </h2>
            <h1 className="font-medium">
              Next Water Date: {data.NextWaterDate}
            </h1>
            <p>
              <span className="font-medium">Description:</span>{" "}
              {data.Description}
            </p>
          </div>
        </div>
      </section>
    </div>

    // <div>
    //   <section className="mx-auto grid grid-cols-2">
    //     <div className="flex items-center gap-10 shadow-lg p-5 bg-[#F4F3F0] rounded-2xl">
    //       <figure className="w-250">
    //         <img className="w-full" src={data.img} alt="" />
    //       </figure>
    //       <div className="text-gray-600">
    //         <h2 className="card-title text-2xl">{data.name}</h2>
    //         <h2 className="font-medium">Categorie: {data.category}</h2>
    //         <h2 className="font-medium">plants Water: {data.plantsWater}</h2>
    //         <h2 className="font-medium">plants Care: {data.plantsCare}</h2>
    //         <h2 className="font-medium">
    //           last Water Date: {data.lastWaterDate}
    //         </h2>
    //         <h1 className="font-medium">
    //           Next Water Date: {data.NextWaterDate}
    //         </h1>
    //         <p>
    //           <span className="font-medium">Description :</span>{" "}
    //           {data.Description}
    //         </p>
    //       </div>
    //     </div>
    //   </section>
    // </div>
  );
};

export default SinglePlantCard;
