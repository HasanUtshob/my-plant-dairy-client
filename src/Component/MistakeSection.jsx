import React from "react";
import Lottee1 from "../assets/images/2.json";
import Lottie from "lottie-react";
const MistakeSection = () => {
  return (
    <div className="my-24">
      <div className="p-10 bg-base-300 shadow-2xl mb-5">
        <h1 className="text-4xl font-bold text-center">
          Top 5 Plant Care Mistakes
        </h1>
      </div>
      <section className="w-10/12 mx-auto md:flex justify-center gap-5 items-center">
        <div className="md:w-[400px] mb-2 md:mb-0 p-10 shadow-2xl rounded-2xl">
          <Lottie animationData={Lottee1} loop={true}></Lottie>
        </div>
        <div>
          <div className="collapse collapse-arrow bg-base-100 border border-base-300">
            <input type="radio" name="my-accordion-2" defaultChecked />
            <div className="collapse-title font-semibold">
              🌱 1. Overwatering
            </div>
            <div className="collapse-content text-sm">
              <ul className="list-disc p-3">
                <li>
                  Why it’s bad: Most houseplants die from too much water, not
                  too little.
                </li>
                <li>
                  Fix it: Water only when the top 1–2 inches of soil are dry.
                  Use pots with drainage holes.
                </li>
              </ul>
            </div>
          </div>
          <div className="collapse collapse-arrow bg-base-100 border border-base-300">
            <input type="radio" name="my-accordion-2" />
            <div className="collapse-title font-semibold">
              ☀️ 2. Wrong Light Conditions
            </div>
            <div className="collapse-content text-sm">
              <ul className="list-disc p-3">
                <li>
                  Mistake: Putting shade-loving plants in direct sun or
                  sun-loving plants in a dark corner.
                </li>
                <li>
                  Fix it: Research your plant's light needs (e.g., bright
                  indirect, low light, full sun).
                </li>
              </ul>
            </div>
          </div>
          <div className="collapse collapse-arrow bg-base-100 border border-base-300">
            <input type="radio" name="my-accordion-2" />
            <div className="collapse-title font-semibold">
              💩 5. Over-Fertilizing
            </div>
            <div className="collapse-content text-sm">
              <ul className="list-disc p-3">
                <li>
                  Mistake: Adding fertilizer too often or in high concentration.
                </li>
                <li>
                  Fix it: Feed during the growing season (spring/summer) only,
                  and follow package directions.
                </li>
              </ul>
            </div>
          </div>
          <div className="collapse collapse-arrow bg-base-100 border border-base-300">
            <input type="radio" name="my-accordion-2" />
            <div className="collapse-title font-semibold">
              🐛 7. Ignoring Pests
            </div>
            <div className="collapse-content text-sm">
              <ul className="list-disc p-3">
                <li>Common pests: Spider mites, aphids, mealybugs.</li>
                <li>
                  Fix it: Inspect leaves regularly. Wipe pests with neem oil or
                  insecticidal soap.
                </li>
              </ul>
            </div>
          </div>
          <div className="collapse collapse-arrow bg-base-100 border border-base-300">
            <input type="radio" name="my-accordion-2" />
            <div className="collapse-title font-semibold">
              🍂 3. Ignoring Signs of Stress
            </div>
            <div className="collapse-content text-sm">
              <ul className="list-disc p-3">
                <li>Example signs: Yellow leaves, brown tips, drooping.</li>
                <li>
                  Fix it: Learn your plant’s "language." These are often signs
                  of watering, light, or pest issues.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MistakeSection;
