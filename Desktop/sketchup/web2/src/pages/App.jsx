// import React from 'react'
import {
    createBrowserRouter,
    RouterProvider,
  } from "react-router-dom";
import Login from "./Login";
import Dashboard from "./Dashboard";

const router = createBrowserRouter([
    {
      path: "/login",
      element: <Login /> ,
    },
    {
      path: "/dashboard",
      element: <Dashboard /> ,
    },
    
  ]);

const App = () => {
  return (
    <RouterProvider router={router} />
  )
}

export default App
