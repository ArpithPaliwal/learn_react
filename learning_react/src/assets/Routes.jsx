// src/routes/AppRoutes.jsx
import React from "react";
import { createBrowserRouter, createRoutesFromElements, Route } from "react-router-dom";
import Layout from "../Layout.jsx";
import Home from "../components/Home/Home.jsx";
import About from "../components/About/About.jsx";

import User from "../components/User/User.jsx";
import Github, { githubInfoLoader } from "../components/Github/Github.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route path="" element={<Home />} />
      <Route path="about" element={<About />} />
      
      <Route path="user/:userid" element={<User />} />
      <Route
        path="github"
        element={<Github />}
        loader={githubInfoLoader}
      />
    </Route>
  )
);

export default router;
