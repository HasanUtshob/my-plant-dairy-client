import React, { use, useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../Context/AuthContext";

const Navber = () => {
  const { user, logout } = use(AuthContext);
  const [Userdata, setUserdata] = useState(null);

  useEffect(() => {
    if (!user?.email || Userdata) return;
    const encodedEmail = encodeURIComponent(user.email);
    fetch(`http://localhost:3000/users/${encodedEmail}`)
      .then((res) => res.json())
      .then((data) => setUserdata(data));
  }, [user?.email, Userdata]);

  const handlesignout = () => {
    logout()
      .then(() => console.log("SignOut Successfully"))
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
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
                  <NavLink to="/addplants">Add Plant</NavLink>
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
            alt=""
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
          <li>
            <NavLink to="/addplant">Add Plant</NavLink>
          </li>
          <li>
            <NavLink to="/myplants">My Plants</NavLink>
          </li>
        </ul>
      </div>
      {user ? (
        <div className="navbar-end dropdown dropdown-bottom">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="w-10 rounded-full">
              <img alt="Tailwind CSS Navbar component" src={Userdata?.photo} />
            </div>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <a className="justify-between">{Userdata?.name}</a>
            </li>
            <li>
              <Link to={"/myprofile"}>My Profile</Link>
            </li>
            <li>
              <Link onClick={handlesignout}>Logout</Link>
            </li>
          </ul>
        </div>
      ) : (
        <div className="navbar-end gap-1">
          <Link to="/login" className="btn">
            Login
          </Link>
          <Link to="/registration" className="btn">
            Register
          </Link>
        </div>
      )}
    </div>
  );
};

export default Navber;
