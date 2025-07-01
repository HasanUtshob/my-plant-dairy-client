import React, { use } from "react";
import { AuthContext } from "../Context/AuthContext";
import { Link } from "react-router";
import { FaRegEdit, FaRegEye } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import Swal from "sweetalert2";

const Myplants = () => {
  const { Userdata, setUserdata } = use(AuthContext);
  const plantsArray = Array.isArray(Userdata) ? Userdata : [];

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://plant-tracker-server-five.vercel.app/myplants/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount) {
              Swal.fire({
                position: "top-end",
                icon: "success",
                title: "Plant has been deleted.",
                showConfirmButton: false,
                timer: 1500,
              });
              // set the remaing Coffee
              const remaingPlants = Userdata.filter((data) => data._id !== id);
              setUserdata(remaingPlants);
            }
          });
      }
    });
  };
  return (
    <>
      <section className="w-11/12 md:w-10/12 mx-auto my-10 text-center space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold">My Plants</h1>
      </section>

      <section className="w-11/12 md:w-10/12 mx-auto my-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        {plantsArray.map((plants) => (
          <div
            key={plants._id}
            className="w-full flex flex-col md:flex-row gap-5 items-center shadow-lg p-5 bg-[#F4F3F0] rounded-2xl"
          >
            {/* Image */}
            <figure className="w-full md:w-[150px] p-3 md:p-5 shadow-2xl rounded-2xl">
              <img
                className="w-full h-40 md:h-auto object-cover rounded-xl"
                src={plants?.img}
                alt="plant"
              />
            </figure>

            {/* Info */}
            <div className="flex-1 space-y-1 text-center md:text-left">
              <h2 className="text-xl md:text-2xl font-semibold text-black">
                {plants?.name}
              </h2>
              <p className="font-medium text-black">
                Category: {plants?.category}
              </p>
              <p className="font-medium text-black">
                Water Frequency: {plants?.plantsWater}
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-2 mt-3 md:mt-0">
              <Link to={`/plantdetails/${plants?._id}`}>
                <button className="btn btn-sm md:btn-md">
                  <FaRegEye size={18} />
                </button>
              </Link>
              <Link to={`/plantupdate/${plants?._id}`}>
                <button className="btn btn-sm md:btn-md">
                  <FaRegEdit size={18} />
                </button>
              </Link>
              <button
                onClick={() => handleDelete(plants?._id)}
                className="btn btn-sm md:btn-md"
              >
                <MdDelete size={18} />
              </button>
            </div>
          </div>
        ))}
      </section>
    </>
  );
};

export default Myplants;
