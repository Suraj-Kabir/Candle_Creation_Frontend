import { FaInstagram } from "react-icons/fa";
import { PiInstagramLogoLight } from "react-icons/pi";
import { Link } from "react-router-dom";

const SocialPage = () => {
  return (
    <div>
      <div className="flex justify-center items-center text-2xl gap-2 py-10">
        We're Social <PiInstagramLogoLight />
      </div>
      <div className="grid grid-cols-3 p-1 gap-px">
        {Array(
          "https://scontent.cdninstagram.com/v/t51.82787-15/611702233_18093184196297176_6466123064051773796_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=108&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiRkVFRC5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=__3n8RgIHKgQ7kNvwHhRM0Q&_nc_oc=AdlkCN2_fIS0W3yl-03w0NFVpyRC7UguBeaBZpiQoB0PaRoEDVQYiY56uwuKGZ2a_PQ&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=njGynVsXSO4K6oQSF0Qt9Q&oh=00_AfrjRPeNvzhWT2tsvUzcQNjusgoaHailkoiWKk84XuxqdQ&oe=69697531",
          "https://scontent.cdninstagram.com/v/t51.82787-15/604536219_18091574723297176_3765442710006798919_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=109&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiRkVFRC5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=8E9v7KOAqzQQ7kNvwFt73fq&_nc_oc=AdmPNZ28CzJnr9AesgzpzMlc_tTm6GtT6Jzvx76wHVnVaJglnnNQfI-sSHIWOZRIkME&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=njGynVsXSO4K6oQSF0Qt9Q&oh=00_Afp06tCvP9UHzq0nZDs2tboINbZdlSpUmDffg0YvwSUMpw&oe=6969A058",
          "https://scontent.cdninstagram.com/v/t51.82787-15/602991015_18091089773297176_3463942286364464411_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=109&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiRkVFRC5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=eLoOOnRaR_UQ7kNvwE7FTU8&_nc_oc=AdkvGj81G2ZuMTCZyVpV-MWv2EEJxP_jp8FzMpkOzPvNJllj40KPQ3ZvMChcG5L6JWI&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=njGynVsXSO4K6oQSF0Qt9Q&oh=00_Afq42oRjJieMnR3Rytbh3XlxSD1a1lf9X-hj7gxCvxmbOA&oe=69699468",
          "https://scontent.cdninstagram.com/v/t51.82787-15/597723870_18090227960297176_5942868811837306950_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=107&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiRkVFRC5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=yhAR-YT_ahcQ7kNvwGJHtIV&_nc_oc=AdkCqJo847Gxu0IyP11lTCK5Y9wBK6zfe7otBBlm0RUn85Tg0OJtyVq8-vOtpJKzvz4&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=njGynVsXSO4K6oQSF0Qt9Q&oh=00_AfrMhzDcQ4QklXDkWwEXitOABMbBBxbH4p8GfeI7vbtGJg&oe=69699110",
          "https://scontent.cdninstagram.com/v/t51.82787-15/587488394_18088997984297176_5988381342968201820_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=111&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiRkVFRC5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=GnjzMOyC83MQ7kNvwFHRf8z&_nc_oc=AdnpvQQRmdQ3J6-p-K8WHHl5uFKE_XSFTEDzMGLxwto73abv8y_EBKn-h1UkYChBZKw&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=njGynVsXSO4K6oQSF0Qt9Q&oh=00_AfqgACvzD3aa1pOYNboxF-TWjsClec5T9-xMS6bMu_HvHA&oe=6969A4F8",
          "https://scontent.cdninstagram.com/v/t51.82787-15/583258288_18088347428297176_4921663674797082736_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=108&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiRkVFRC5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=V1lBJKcT5N4Q7kNvwG2KefR&_nc_oc=Adl7yrX3J6EF3AUCmpXouxBjmpomTRzAr8WfKJSfWqmU0oKFNp-_1qo2xontr5TprRA&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=MVRJ7TGJHKODfEXPTM9WXw&oh=00_Afr8lLX5IO-zUC_CD5TneL-nyu5EQBiMGd7FtTOTSht1bg&oe=696997B9"
        ).map((img: any, idx: number) => (
          <Link
            key={idx}
            to="/products/product-name"
            className="group h-[460px] relative block overflow-hidden"
          >
            <div className="relative h-full overflow-hidden shadow-xl lg:order-2">
              <img
                src={img}
                alt="Collection"
                className="w-full h-full object-cover transition-transform duration-500 transform group-hover:scale-105"
              />
            </div>

            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/60 transition-colors duration-500">
              <div className="flex justify-center items-center h-full overflow-hidden">
                <h1 className="text-white text-2xl transform translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <FaInstagram />
                </h1>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SocialPage;
