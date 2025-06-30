import React from "react";

const FriendlyTree = () => {
  return (
    <div className="w-10/12 mx-auto">
      <div className="px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
        <div className="max-w-xl mb-6 sm:mx-auto sm:text-center md:mb-10 lg:max-w-2xl">
          <p className="mb-1 text-xs font-semibold tracking-wide uppercase md:mb-2">
            Beginner-Friendly Plants
          </p>
          <p className="text-base text-gray-700 md:text-lg">
            low light, infrequent watering, and neglect. Very hardy and
            resilient, making it perfect for beginners or those who often forget
            to care for their plants.
          </p>
        </div>
        <div className="grid gap-6 row-gap-5 lg:grid-cols-3">
          <div>
            <img
              className="object-cover w-full h-64 mb-6 rounded shadow-lg lg:h-80 xl:h-96"
              src="https://i.ibb.co/PvXndbcR/Watermark-1200-x-1800-1-jpg.webp"
              alt=""
            />
            <h5 className="mb-2 text-xl font-bold leading-none sm:text-2xl">
              🍃 Pothos (Epipremnum aureum)
            </h5>
            <p className="text-gray-700">
              <ul className="list-disc p-3">
                <li>Care: Grows quickly, easy to propagate</li>
                <li>Light: Medium to bright, </li>
                <li>indirect Water: Once the top inch is dry</li>
                <li>Why: Air purifying, trails beautifully</li>
              </ul>
            </p>
          </div>
          <div>
            <img
              className="object-cover w-full h-64 mb-6 rounded shadow-lg lg:h-80 xl:h-96"
              src="https://i.ibb.co/jk6s4QWH/gabriella-plants-zamioculcas-zamiifolia-nova-star-4-1160082290.webp"
              alt=""
            />
            <h5 className="mb-2 text-xl font-bold leading-none sm:text-2xl">
              🌵 ZZ Plant (Zamioculcas zamiifolia)
            </h5>
            <p className="text-gray-700">
              <ul className="list-disc p-3">
                <li>Care: Almost unkillable</li>
                <li>Light: Low to bright, indirect </li>
                <li>Water: Every 2–3 weeks</li>
                <li>Why: Glossy leaves, drought-tolerant</li>
              </ul>
            </p>
          </div>
          <div>
            <img
              className="object-cover w-full h-64 mb-6 rounded shadow-lg lg:h-80 xl:h-96"
              src="https://i.ibb.co/v66CgCKM/08-01-24-HG-Crisp242.webp"
              alt=""
            />
            <h5 className="mb-2 text-xl font-bold leading-none sm:text-2xl">
              🌱 Spider Plant (Chlorophytum comosum)
            </h5>
            <p className="text-gray-700">
              <ul className="list-disc p-3">
                <li>Care: Fast grower</li>
                <li>Light: Bright, indirect </li>
                <li>Water: Weekly</li>
                <li>Why: Makes baby plants (pups) easily</li>
              </ul>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FriendlyTree;
