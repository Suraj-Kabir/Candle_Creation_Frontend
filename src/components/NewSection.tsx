import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { GiDelicatePerfume } from "react-icons/gi";
import { Link } from "react-router-dom";
export default function NewSection() {
  return (
    <>
      <div className="flex justify-center items-center text-2xl gap-2 py-10">
        Shop by Fragrance
        <GiDelicatePerfume />
      </div>
      <Swiper
        slidesPerView={4}
        centeredSlides={true}
        spaceBetween={30}
        pagination={{
          type: "fraction",
        }}
        navigation={true}
        modules={[Navigation]}
        className="mySwiper"
      >
        <SwiperSlide>
          <Link
            to="/products/product-name"
            className="group h-[550px] mb-4 relative block overflow-hidden"
          >
            <div className="relative h-full overflow-hidden shadow-xl lg:order-2">
              <img
                src="https://www.misa.in/cdn/shop/files/Sacred-Sanctuary_1_460x.jpg?v=1723101171"
                alt="Collection"
                className="w-full h-full object-cover transition-transform duration-500 transform group-hover:scale-105"
              />
            </div>

            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-500">
              <div className="flex justify-center items-center h-full overflow-hidden">
                <h1 className="text-white text-2xl transform translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  Collection Name
                </h1>
              </div>
            </div>
          </Link>
        </SwiperSlide>
        <SwiperSlide>
          <Link
            to="/products/product-name"
            className="group h-[550px] mb-4 relative block overflow-hidden"
          >
            <div className="relative h-full overflow-hidden shadow-xl lg:order-2">
              <img
                src="https://www.misa.in/cdn/shop/files/Sacred-Sanctuary_1_460x.jpg?v=1723101171"
                alt="Collection"
                className="w-full h-full object-cover transition-transform duration-500 transform group-hover:scale-105"
              />
            </div>

            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-500">
              <div className="flex justify-center items-center h-full overflow-hidden">
                <h1 className="text-white text-2xl transform translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  Collection Name
                </h1>
              </div>
            </div>
          </Link>
        </SwiperSlide>
        <SwiperSlide>
          <Link
            to="/products/product-name"
            className="group h-[550px] mb-4 relative block overflow-hidden"
          >
            <div className="relative h-full overflow-hidden shadow-xl lg:order-2">
              <img
                src="https://www.misa.in/cdn/shop/files/Sacred-Sanctuary_1_460x.jpg?v=1723101171"
                alt="Collection"
                className="w-full h-full object-cover transition-transform duration-500 transform group-hover:scale-105"
              />
            </div>

            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-500">
              <div className="flex justify-center items-center h-full overflow-hidden">
                <h1 className="text-white text-2xl transform translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  Collection Name
                </h1>
              </div>
            </div>
          </Link>
        </SwiperSlide>
        <SwiperSlide>
          <Link
            to="/products/product-name"
            className="group h-[550px] mb-4 relative block overflow-hidden"
          >
            <div className="relative h-full overflow-hidden shadow-xl lg:order-2">
              <img
                src="https://www.misa.in/cdn/shop/files/Sacred-Sanctuary_1_460x.jpg?v=1723101171"
                alt="Collection"
                className="w-full h-full object-cover transition-transform duration-500 transform group-hover:scale-105"
              />
            </div>

            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-500">
              <div className="flex justify-center items-center h-full overflow-hidden">
                <h1 className="text-white text-2xl transform translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  Collection Name
                </h1>
              </div>
            </div>
          </Link>
        </SwiperSlide>
      </Swiper>
    </>
  );
}
