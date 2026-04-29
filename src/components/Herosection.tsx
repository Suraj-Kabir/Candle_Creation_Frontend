// import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// const Herosection = () => {

//   return (
//     <section className="text-white">
//       <div className="flex flex-row justify-between h-full relative box-border">
//         <div className="absolute z-5 top-1/2 transform -translate-y-1/2 flex flex-row justify-between w-full gap-4 box-border">
//           <button className="text-gray-300 hover:text-white cursor-pointer  text-2xl flex items-center m-4 py-10">
//             <FaChevronLeft className="" />
//           </button>
//           <button className="text-gray-300 hover:text-white cursor-pointer  text-2xl flex items-center m-4 py-10">
//             <FaChevronRight />
//           </button>
//         </div>
//         <div className="w-full h-full">
//           <img
//             className="object-contain w-full h-full"
//             src="https://www.misa.in/cdn/shop/files/Desktop_Banners_1520_x_650_px__20241206_153905_0000_1512x.png?v=1733560550"
//           />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Herosection;

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEventHandler,
} from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

type Slide = { src: string };

type Props = {
  images: (string | Slide)[];
  intervalMs?: number;
};

export default function HeroCarousel({ intervalMs = 10000 }: Props) {
  const images = [
    "https://www.misa.in/cdn/shop/files/Desktop_Banners_1520_x_650_px__20241206_153905_0000_1512x.png?v=1733560550",
    "https://www.misa.in/cdn/shop/files/20230920_165402_0000_1_1080x.jpg?v=1695279680",
    "https://www.misa.in/cdn/shop/files/Desktop_Banners_1520_x_650_px__20240923_172509_0000_1080x.png?v=1727351655",
  ];
  const slides = useMemo<Slide[]>(
    () => images.map((img) => (typeof img === "string" ? { src: img } : img)),
    [images]
  );

  const [index, setIndex] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // 🔁 Auto slide
  useEffect(() => {
    if (slides.length <= 1) return;

    timerRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, Math.max(4000, intervalMs));

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [slides.length, intervalMs]);

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, Math.max(4000, intervalMs));
  };

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % slides.length);
    resetTimer();
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
    resetTimer();
  };

  const goTo = (i: number) => {
    setIndex(i);
    resetTimer();
  };

  const handleProductsClick: MouseEventHandler<HTMLAnchorElement> = (e) => {
    e.preventDefault();
    document.getElementById("SERVICES")?.scrollIntoView({ behavior: "smooth" });
  };

  if (!slides.length) return null;

  return (
    <section className="relative h-screen w-full overflow-hidden text-white">
      {/* Slides */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            i === index ? "opacity-100 z-0" : "opacity-10 z-0"
          }`}
          style={{
            backgroundImage: `url(${slide.src})`,
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black/40" />
        </div>
      ))}

      {/* Left Button */}
      {slides.length > 1 && (
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 z-0 -translate-y-1/2 
                     bg-white/20 hover:bg-white/30 backdrop-blur-md
                     p-3 rounded-full transition"
        >
          <FiChevronLeft size={24} />
        </button>
      )}

      {/* Right Button */}
      {slides.length > 1 && (
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 z-0 -translate-y-1/2 
                     bg-white/20 hover:bg-white/30 backdrop-blur-md
                     p-3 rounded-full transition"
        >
          <FiChevronRight size={24} />
        </button>
      )}

      {/* Dots */}
      {slides.length > 1 && (
        <div className="absolute bottom-6 left-1/2  flex -translate-x-1/2 gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`h-3 w-3 rounded-full transition ${
                i === index ? "bg-white" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      )}

      {/* Scroll Indicator */}
      <div
        onClick={() => window.scrollTo({ top: 600, behavior: "smooth" })}
        className="absolute bottom-16 left-1/2 -translate-x-1/2 cursor-pointer"
      >
        <div className="h-10 w-6 animate-bounce border-2 border-white rounded-2xl flex justify-center">
          <div className="h-2 w-1 rounded-xl bg-white mt-1" />
        </div>
      </div>
    </section>
  );
}
