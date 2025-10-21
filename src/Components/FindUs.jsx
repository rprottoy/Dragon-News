import React from "react";
import { FaFacebook } from "react-icons/fa";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";

const FindUs = () => {
  return (
    <div>
      <h2 className="font-bold mb-5">Find Us on</h2>
      <div>
        <div className="join join-vertical  w-full">
          <button className="justify-start bg-base-100 btn join-item">
            <FaFacebook /> Facebook
          </button>
          <button className="justify-start bg-base-100 btn join-item">
            <FaInstagram /> Instagram
          </button>
          <button className="justify-start bg-base-100 btn join-item">
            <FaXTwitter /> TwitterX
          </button>
        </div>
      </div>
    </div>
  );
};

export default FindUs;
