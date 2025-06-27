import React from "react";
import Banner from "./Banner";
import NewPlant from "./NewPlant";

const Home = () => {
  return (
    <div>
      {/* Slider Section */}
      <section className="mb-25">
        <Banner></Banner>
      </section>
      {/* New Plants Section */}
      <section className="mb-24 w-10/12 mx-auto">
        <NewPlant></NewPlant>
      </section>
    </div>
  );
};

export default Home;
