import React, { use } from "react";
import { AuthContext } from "../Context/AuthContext";
import { Link } from "react-router";
import { FaRegEdit, FaRegEye } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import Swal from "sweetalert2";

const Myplants = () => {
  const { Userdata, setUserdata } = use(AuthContext);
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
        fetch(`http://localhost:3000/myplants/${id}`, {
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
      <section className="w-10/12 mx-auto my-10 text-center space-y-2">
        <h1 className="text-4xl font-bold">All Plants</h1>
      </section>
      <section className="w-10/12 mx-auto my-10 space-y-5 gap-5 justify-center grid grid-cols-2">
        {Userdata.map((plants) => (
          <div
            key={plants._id}
            className=" w-[550px] flex justify-between gap-5 items-center shadow-lg p-5 bg-[#F4F3F0] rounded-2xl"
          >
            <figure className="w-[150px] p-5 shadow-2xl rounded-2xl">
              <img className="w-full" src={plants?.img} alt="Movie" />
            </figure>
            <div className="">
              <h2 className="card-title text-2xl">{plants?.name}</h2>
              <h2 className="font-medium">Categorie: {plants?.category}</h2>
              <h2 className="font-medium">
                Water Frequency : {plants?.plantsWater}
              </h2>
            </div>
            <div className="">
              <div className="flex flex-col gap-3">
                <Link to={`/plantdetails/${plants?._id}`}>
                  <button className="btn">
                    <FaRegEye size={24} />
                  </button>
                </Link>
                <Link to={`/plantupdate/${plants?._id}`}>
                  <button className="btn">
                    <FaRegEdit size={24} />
                  </button>
                </Link>
                <button
                  onClick={() => handleDelete(plants?._id)}
                  className="btn"
                >
                  <MdDelete size={24} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>
    </>
  );
};

export default Myplants;
