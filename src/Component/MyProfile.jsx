import React, { use, useEffect, useState } from "react";
import { MdEdit } from "react-icons/md";
import { IoMdCloseCircle } from "react-icons/io";
import { AuthContext } from "../Context/AuthContext";
import Swal from "sweetalert2";

const MyProfile = () => {
  const { user } = use(AuthContext);
  const [showForm, setShowForm] = useState(false);
  const toggleForm = () => {
    setShowForm(!showForm);
  };
  const [Userdata, setUserdata] = useState(null);
  useEffect(() => {
    if (!user?.email) return;
    const encodedEmail = encodeURIComponent(user.email);
    fetch(`https://plant-tracker-server-five.vercel.app/users/${encodedEmail}`)
      .then((res) => res.json())
      .then((data) => {
        setUserdata(data);
      });
  }, [user?.email]);

  const handleUserUpdate = async (e) => {
    const id = Userdata?._id;
    e.preventDefault();
    const form = e.target;
    const User = new FormData(form);
    const updateUser = Object.fromEntries(User.entries());
    // console.log(updateUser);

    // send database

    await fetch(
      `https://plant-tracker-server-five.vercel.app/profileupdate/${id}`,
      {
        method: "PUT",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(updateUser),
      }
    )
      .then((res) => res.json())
      .then((data) => {
        // console.log(data);
        if (data.modifiedCount) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Profile Update Successfully",
            showConfirmButton: false,
            timer: 1500,
          });
        }
      });
  };

  return (
    <div className="max-w-2xl w-11/12 mx-auto my-10 p-6 bg-white shadow-lg rounded-3xl relative">
      {/* Profile Info */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div className="space-y-1 text-center md:text-left">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-800">
            {Userdata?.name}
          </h2>
          <p className="text-gray-500 text-sm">Email: {Userdata?.email}</p>
          <p className="text-gray-500 text-sm">
            Date of Birth: {Userdata?.dob}
          </p>
          <p className="text-gray-500 text-sm">Gender: {Userdata?.gender}</p>
          <p className="text-gray-500 text-sm">
            Account Created: {Userdata?.creationTime}
          </p>
          <p className="text-gray-500 text-sm">
            Last Sign In: {Userdata?.lastSignInTime}
          </p>
        </div>

        <img
          className="w-20 h-20 rounded-full object-cover border-2 border-gray-300 mx-auto md:mx-0"
          src={Userdata?.photo}
          alt="User Avatar"
        />
      </div>

      {/* Edit Button */}
      <button
        onClick={toggleForm}
        className="absolute top-4 right-4 px-3 py-1 rounded-full bg-base-100 hover:bg-black hover:text-white transition"
      >
        {showForm ? <IoMdCloseCircle size={20} /> : <MdEdit size={20} />}
      </button>

      {/* Conditional Edit Form */}
      {showForm && (
        <div className="mt-6">
          <div className="relative py-3">
            <div className="relative px-4 py-8 rounded-3xl sm:p-10 bg-gray-50">
              <form onSubmit={handleUserUpdate}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-sm text-gray-500 font-medium">
                      Full Name
                    </label>
                    <input
                      className="border rounded-lg px-3 py-2 text-sm w-full text-black"
                      type="text"
                      name="name"
                      defaultValue={Userdata?.name}
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-500 font-medium">
                      Photo URL
                    </label>
                    <input
                      className="border rounded-lg px-3 py-2 text-sm w-full text-black"
                      type="text"
                      name="photo"
                      defaultValue={Userdata?.photo}
                    />
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-sm text-gray-500 font-medium">
                      Date of Birth
                    </label>
                    <input
                      className="border rounded-lg px-3 py-2 text-sm w-full text-black"
                      type="date"
                      name="dob"
                      defaultValue={Userdata?.dob}
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-500 font-medium">
                      Gender
                    </label>
                    <select
                      className="border rounded-lg px-3 py-2 text-sm w-full text-black"
                      name="gender"
                      defaultValue={Userdata?.gender}
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="submit"
                    className="py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white w-full rounded-lg"
                  >
                    Update Profile
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyProfile;
