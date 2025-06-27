import { createBrowserRouter } from "react-router";
import Rootlayout from "../layout/Rootlayout";
import Home from "../Component/Home";
import Login from "../Component/Login";
import Registration from "../Component/Registration";
import Allplants from "../Component/Allplants";
import Privateroutes from "./Privateroutes";
import Addplants from "../Component/Addplants";
import Myplants from "../Component/Myplants";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Rootlayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/allplants",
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
    ],
  },
]);
