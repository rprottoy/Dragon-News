import React, { Suspense } from "react";
import CategoryNews from "../../Pages/CategoryNews";
import Categories from "../Catagories";

const LeftAside = () => {
  return (
    <div>
      <Suspense
        fallback={<span className="loading loading-spinner loading-xs"></span>}
      >
        <Categories></Categories>
      </Suspense>
    </div>
  );
};

export default LeftAside;
