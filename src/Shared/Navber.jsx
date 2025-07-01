import React, { use, useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import Swal from "sweetalert2";

const Navber = () => {
  const { user, logout } = use(AuthContext);
  const [Userdata, setUserdata] = useState(null);

  useEffect(() => {
    if (!user?.email || Userdata) return;
    const encodedEmail = encodeURIComponent(user.email);
    fetch(`https://plant-tracker-server-five.vercel.app/users/${encodedEmail}`)
      .then((res) => res.json())
      .then((data) => setUserdata(data));
  }, [user?.email, Userdata]);

  const handlesignout = () => {
    logout()
      .then(() => {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Sign Out Successfully",
          showConfirmButton: false,
          timer: 1500,
        });
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div className="navbar bg-base-100 shadow-sm px-4">
      <div className="navbar-start">
        <div className="dropdown">
          <label tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow"
          >
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <Link to="/allplants">All Plants</Link>
            </li>
            {user && (
              <>
                <li>
                  <NavLink to="/addplant">Add Plant</NavLink>
                </li>
                <li>
                  <NavLink to="/myplants">My Plants</NavLink>
                </li>
              </>
            )}
          </ul>
        </div>
        <Link to="/">
          <img
            className="w-18 h-15"
            src="https://i.ibb.co/N2n8gZBd/output-onlinepngtools.png"
            alt="Logo"
          />
        </Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/allplants">All Plants</NavLink>
          </li>
          {user && (
            <>
              <li>
                <NavLink to="/addplant">Add Plant</NavLink>
              </li>
              <li>
                <NavLink to="/myplants">My Plants</NavLink>
              </li>
            </>
          )}
        </ul>
      </div>

      {/* Dark Mode Toggle + User or Auth Buttons */}
      <div className="navbar-end flex items-center gap-4">
        {/* Dark Mode Toggle */}
        <label className="swap swap-rotate cursor-pointer">
          <input
            type="checkbox"
            onChange={(e) => {
              if (e.target.checked) {
                document.documentElement.setAttribute("data-theme", "dark");
              } else {
                document.documentElement.setAttribute("data-theme", "light");
              }
            }}
          />
          {/* Sun Icon */}
          <svg
            className="swap-off fill-current w-8 h-8"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <path d="M5.64 17l-.71.71a1 1 0 001.41 1.41l.71-.71a1 1 0 00-1.41-1.41zM12 5a1 1 0 00-1-1V3a1 1 0 002 0v1a1 1 0 00-1 1zm7 7h1a1 1 0 100-2h-1a1 1 0 000 2zm-7 7a1 1 0 001-1v-1a1 1 0 10-2 0v1a1 1 0 001 1zm6.36-4.64a1 1 0 001.41-1.41l-.71-.71a1 1 0 10-1.41 1.41l.71.71zM12 9a3 3 0 110 6 3 3 0 010-6z" />
          </svg>
          {/* Moon Icon */}
          <svg
            className="swap-on fill-current w-8 h-8"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <path d="M21.64 13a1 1 0 00-1.05-.14 8 8 0 01-3.37.73 8.15 8.15 0 01-5.11-3.81 8.59 8.59 0 01.25-2 1 1 0 00-1.34-1.34A10.14 10.14 0 1022 14.05a1 1 0 00-.36-.05z" />
          </svg>
        </label>
        {user ? (
          <div className="dropdown dropdown-bottom dropdown-end">
            <label
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full">
                <img alt="User Avatar" src={Userdata?.photo} />
              </div>
            </label>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow"
            >
              <li>
                <a className="justify-between">{Userdata?.name}</a>
              </li>
              <li>
                <Link to="/myprofile">My Profile</Link>
              </li>
              <li>
                <Link onClick={handlesignout}>Logout</Link>
              </li>
            </ul>
          </div>
        ) : (
          <>
            <Link to="/login" className="btn btn-outline">
              Login
            </Link>
            <Link to="/registration" className="btn btn-primary">
              Register
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Navber;
