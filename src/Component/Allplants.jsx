import React from "react";
import { Link, useLoaderData } from "react-router";

const Allplants = () => {
  const data = useLoaderData();
  // const handleDetails = (id) => {
  //   console.log(id);
  //   fetch(`http://localhost:5173//details/${id}`)
  //     .then((res) => res.json())
  //     .then((data) => console.log(data));
  // };
  return (
    <div className="w-10/12 mx-auto">
      <section className="w-10/12 mx-auto my-10 text-center space-y-2">
        <h1 className="text-4xl font-bold">All Plants</h1>
      </section>
      <section></section>
      <section className="space-y-5 gap-5 my-10 justify-center grid grid-cols-2">
        {data.map((plants) => (
          <div className=" w-[550px] flex gap-4 justify-between items-center shadow-lg p-5 bg-[#F4F3F0] rounded-2xl">
            <figure className="w-[150px] p-5 shadow-2xl rounded-2xl">
              <img className="w-full" src={plants?.img} alt="plants" />
            </figure>
            <div className="">
              <h2 className="card-title text-2xl">{plants?.name}</h2>
              <h2 className="font-medium">Categorie: {plants?.category}</h2>
              <h2 className="font-medium">
                Water Frequency: {plants?.plantsWater}
              </h2>
            </div>
            <div className="">
              <div className="flex flex-col gap-3">
                <Link to={`/plantdetails/${plants._id}`}>
                  <button
                    // onClick={() => handleDetails(plants._id)}
                    className="btn btn-info"
                  >
                    Details
                  </button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Allplants;
