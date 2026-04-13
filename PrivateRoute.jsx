import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../context/AuthProvider";

const PrivateRoute = () => {
  const { isUserLogIn } = useContext(AuthContext);
  return isUserLogIn ? <Outlet /> : <Navigate to="/auth" />;
};

export default PrivateRoute;
