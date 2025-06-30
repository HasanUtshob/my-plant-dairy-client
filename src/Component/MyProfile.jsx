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
    fetch(`http://localhost:3000/users/${encodedEmail}`)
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
    console.log(updateUser);

    // send database

    await fetch(`http://localhost:3000/profileupdate/${id}`, {
      method: "PUT",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(updateUser),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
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
    <div className="max-w-xl my-24 mx-auto mt-10 p-6 bg-white shadow-lg rounded-3xl relative">
      {/* Profile Info */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800">
            {Userdata?.name}
          </h2>
          <p className="text-gray-500">Email : {Userdata?.email}</p>
          <p className="text-gray-500">Date of Birth : {Userdata?.dob}</p>
          <p className="text-gray-500">Gender : {Userdata?.gender}</p>
          <p className="text-gray-500">
            Account creation: {Userdata?.creationTime}
          </p>
          <p className="text-gray-500">
            last SignIn: {Userdata?.lastSignInTime}
          </p>
        </div>
        <img
          className="w-16 h-16 rounded-full object-cover border-2 border-gray-300"
          src={Userdata?.photo}
          alt="User Avatar"
        />
      </div>

      {/* Edit Button */}
      <button
        onClick={toggleForm}
        className="absolute top-30 right-8 px-4 py-1 rounded-full bg-base-100 hover:bg-black hover:text-white  transition"
      >
        {showForm ? <IoMdCloseCircle size={20} /> : <MdEdit size={20} />}
      </button>

      {/* Conditional Edit Form */}
      {showForm && (
        <div className="mt-6">
          <div className="relative py-3">
            <div className="relative px-4 py-8  rounded-3xl sm:p-10">
              <form onSubmit={handleUserUpdate}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-semibold text-sm text-gray-400 pb-1 block">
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
                    <label className="font-semibold text-sm text-gray-400 pb-1 block">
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
                    <label className="font-semibold text-sm text-gray-400 pb-1 block">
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
                    <label className="font-semibold text-sm text-gray-400 pb-1 block">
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
                <div className="mt-5">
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
    // <div className="relative py-3 sm:max-w-xl sm:mx-auto">
    //   <div className="relative px-4 py-10 mx-8 md:mx-0 shadow rounded-3xl sm:p-10">
    //     <div className="max-w-md mx-auto text-white">
    //       <form onSubmit={``}>
    //         <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
    //           <div>
    //             <label
    //               className="font-semibold text-sm text-gray-400 pb-1 block"
    //               htmlFor="fullname"
    //             >
    //               Full Name
    //             </label>
    //             <input
    //               className="border rounded-lg px-3 py-2 mt-1 mb-5 text-sm w-full  text-black focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
    //               type="text"
    //               id="fullname"
    //               name="name"
    //             />
    //           </div>
    //           <div>
    //             <label
    //               className="font-semibold text-sm text-gray-400 pb-1 block"
    //               htmlFor="photourl"
    //             >
    //               Photo Url
    //             </label>
    //             <input
    //               className="border rounded-lg px-3 py-2 mt-1 mb-5 text-sm w-full  text-black focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
    //               type="text"
    //               id="photourl"
    //               name="photo"
    //             />
    //           </div>
    //         </div>
    //         <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
    //           <div>
    //             <label
    //               className="font-semibold text-sm text-gray-400 pb-1 block"
    //               htmlFor="dob"
    //             >
    //               Date of Birth
    //             </label>
    //             <input
    //               className="border rounded-lg px-3 py-2 mt-1 mb-5 text-sm w-full  text-black focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
    //               type="date"
    //               id="dob"
    //               name="dob"
    //             />
    //           </div>
    //           <div>
    //             <label
    //               className="font-semibold text-sm text-gray-400 pb-1 block"
    //               htmlFor="gender"
    //             >
    //               Gender
    //             </label>
    //             <select
    //               className="border rounded-lg px-3 py-2 mt-1 mb-5 text-sm w-full text-black focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
    //               id="gender"
    //               name="gender"
    //             >
    //               <option value="male">Male</option>
    //               <option value="female">Female</option>
    //               <option value="other">Other</option>
    //             </select>
    //           </div>
    //         </div>
    //         <div className="my-5">
    //           <button
    //             className="py-2 px-4 bg-blue-600 hover:bg-blue-700 focus:ring-blue-500 focus:ring-offset-blue-200 text-white w-full transition ease-in duration-200 text-center text-base font-semibold shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 rounded-lg"
    //             type="submit"
    //           >
    //             Update Profile
    //           </button>
    //         </div>
    //       </form>
    //     </div>
    //   </div>
    // </div>
  );
};

export default MyProfile;
