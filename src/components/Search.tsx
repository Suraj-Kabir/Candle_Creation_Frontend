import { HiArrowNarrowRight } from "react-icons/hi";
import { IoClose } from "react-icons/io5";

const Search = ({ setSearchModalOpen }: any) => {
  return (
    <div className="fixed flex justify-center items-center top-0 h-screen w-screen bg-black z-50 text-white">
      <div className="border-b border-white flex flex-row gap-4 items-center justify-between pb-2 w-[500px]">
        <input
          type="text"
          placeholder="Type to earch"
          className="p-2 w-96  text-white text-3xl placeholder-white outline-none border-none "
        />
        <HiArrowNarrowRight    size={30}/>
      </div>
      <button
        className="cursor-pointer absolute top-5 left-5"
        onClick={() => setSearchModalOpen(false)}
      >
        <IoClose size={40} />
      </button>
    </div>
  );
};

export default Search;
