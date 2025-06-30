import { createBrowserRouter } from "react-router";
import Rootlayout from "../layout/Rootlayout";
import Home from "../Component/Home";
import Login from "../Component/Login";
import Registration from "../Component/Registration";
import Allplants from "../Component/Allplants";
import Privateroutes from "./Privateroutes";
import Addplants from "../Component/Addplants";
import Myplants from "../Component/Myplants";
import PlantDetails from "../Component/PlantDetails";
import PlantUpdate from "../Component/PlantUpdate";
import MyProfile from "../Component/MyProfile";
import Notfound from "../Component/Notfound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Rootlayout,
    children: [
      {
        index: true,
        loader: () => fetch("http://localhost:3000/plants"),
        Component: Home,
      },
      {
        path: "/allplants",
        loader: () => fetch("http://localhost:3000/plants"),
        Component: Allplants,
      },
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/registration",
        Component: Registration,
      },
      {
        path: "/addplant",
        element: (
          <Privateroutes>
            <Addplants></Addplants>
          </Privateroutes>
        ),
      },
      {
        path: "/myplants",
        element: (
          <Privateroutes>
            <Myplants></Myplants>
          </Privateroutes>
        ),
      },
      {
        path: "/plantdetails/:id",
        loader: ({ params }) =>
          fetch(`http://localhost:3000/plantdetails/${params.id}`),
        element: (
          <Privateroutes>
            <PlantDetails></PlantDetails>
          </Privateroutes>
        ),
      },
      {
        path: "/plantupdate/:id",
        loader: ({ params }) =>
          fetch(`http://localhost:3000/plantupdate/${params.id}`),
        element: (
          <Privateroutes>
            <PlantUpdate></PlantUpdate>
          </Privateroutes>
        ),
      },
      {
        path: "/myprofile",
        element: (
          <Privateroutes>
            <MyProfile></MyProfile>
          </Privateroutes>
        ),
      },
      {
        path: "*",
        element: <Notfound></Notfound>,
      },
    ],
  },
]);
