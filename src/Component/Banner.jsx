import React from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

// import "./styles.css";

// import required modules
import { Autoplay, Pagination } from "swiper/modules";

const Banner = () => {
  const slides = [
    {
      image:
        "https://i.ibb.co/fVvZcRyV/thoughtful-woman-with-flowers-vase-near-green-plant.jpg",
      title: "🌞 Proper Sunlight",
      description:
        "Sunlight is essential for photosynthesis, which helps plants produce energy. Most houseplants thrive in bright, indirect light, while some need full sun.",
    },
    {
      image:
        "https://i.ibb.co/DDRHC9BP/vecteezy-lush-tropical-greenhouse-full-of-diverse-plants-light-57523686.jpg",
      title: "💧 Water Wisely",
      description:
        "Overwatering is one of the most common causes of houseplant death. Always check the soil before watering—if the top inch feels dry, it’s time to water.",
    },
    {
      image:
        "https://i.ibb.co/hFTcbcB3/vecteezy-a-room-with-plants-and-a-wall-that-says-30631100.jpg",
      title: "🌿 Prune Regularly",
      description:
        "Pruning keeps your plants healthy, encourages new growth, and improves appearance. Remove yellowing or dead leaves with clean scissors. ",
    },
    {
      image:
        "https://i.ibb.co/HTzRdcNB/vecteezy-ai-generated-product-advertising-stand-exhibition-wooden-41874523.jpg",
      title: "🌱 Know Your Plant",
      description:
        "Each plant species has unique needs. Succulents love dry soil and sunlight, while ferns prefer humidity and shade. Learn your plant’s water, light, and soil preferences. ",
    },
    {
      image: "https://i.ibb.co/cSDScRYn/indoor-plants-studio.jpg",
      title: "🧪 Fertilize Monthly",
      description:
        "Fertilizing replenishes nutrients in the soil, boosting plant growth. Use a balanced, water-soluble fertilizer every 4–6 weeks during active growing seasons (spring and summer).",
    },
  ];

  return (
    <div>
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 10000 }}
        loop={true}
        slidesPerView={1}
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx}>
            <div className="relative w-full h-[300px] md:h-[500px]">
              {/* 🖼 Background Image */}
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover rounded-md"
              />

              {/* 🧾 Overlay Content */}
              <div className="absolute inset-0 flex items-center justify-center px-4">
                <div className="bg-base-100/90 p-6 border-4 border-amber-600 rounded-2xl max-w-xl text-center">
                  <h2 className="text-xl md:text-4xl font-bold text-black mb-2 animate-fade-in-up">
                    {slide.title}
                  </h2>
                  <p className="text-gray-500 font-medium text-sm md:text-lg animate-fade-in-up delay-200">
                    {slide.description}
                  </p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
export default Banner;
