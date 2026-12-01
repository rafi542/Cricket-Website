import { createBrowserRouter } from "react-router";
import Home from "./pages/Home";
import Root from "./pages/Root";
import Matches from "./pages/Match";
import News from "./pages/News";
import Teams from "./pages/Teams";
import Tickets from "./pages/Tickets";
import Login from "./pages/Login";
import Register from "./pages/Registration";
import Dashboard from "./pages/Dashboard";
const Router = createBrowserRouter([
{
    path: "/",
    element: <Login />
  },

  {
    path: "/login",
    element: <Login />
  },

  {
    path: "/registration",
    element: <Register />
  },


{
  path:'/',
  element: <Root />,
  children:[

     {
      path: "/home",
      element: <Home/>
     },
     {
      path: "/match",
      element: <Matches/>
     },
     {
      path: "/news",
      element: <News/>
     },
     {
      path: "/teams",
      element: <Teams/>
     },
     {
      path: "/tickets",
      element: <Tickets/>
     },
     {
      path: "/dashboard",
      element: <Dashboard/>
     },
   
  ]
}
   
]);

export default Router
