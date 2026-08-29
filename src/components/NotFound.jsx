import React from "react";
import { Link } from "react-router-dom";
import { Lottie } from "lottie-react";
import animation from "../assets/404.json";

const NotFound = () => {
  return (
    <div className="not-found">

      <Lottie
        src={animation}
        autoplay
        loop
        style={{
          width: "500px",
          height: "500px",
        }}
      />

      <h1 className="">404 - Page Not Found</h1>

      <p>
        Sorry, this page doesn't exist.
      </p>

      <Link to="/">
        Go Back Home
      </Link>

    </div>
  );
};

export default NotFound;