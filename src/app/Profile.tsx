
import { FaPlus } from "react-icons/fa";
import { GoPencil } from "react-icons/go";
import { MdErrorOutline } from "react-icons/md";
import { useSelector } from "react-redux";

const Profile = () => {
  const userData = useSelector((state: any) => state?.user?.userData ?? null);
  return (
    <div onClick={() => console.log(userData)} className="py-11 px-30 ">
      <h1 className="font-bold text-xl">Profile</h1>
      <div className="bg-white p-6  my-8 space-y-3 rounded-lg border border-gray-200">
        <div className=" flex flex-row items-center gap-2">
          <h1 className="font-bold text-sm ">
            {userData?.firstName} {userData?.lastName}
          </h1>
          <GoPencil size={13} />
        </div>
        <div className="text-sm">
          <label className="text-gray-500">Email</label>
          <p>{userData?.email}</p>
        </div>
      </div>

      <div className="bg-white p-6  my-8 space-y-3 rounded-lg border border-gray-200">
        <div className=" flex flex-row items-center gap-10">
          <h1 className="font-bold text-sm ">Addresess</h1>
          <div className="flex flex-row gap-1 font-bold text-[13px] items-center">
            <FaPlus className="relative -top-0.5" size={10} />
            <span> Add</span>
          </div>
        </div>
        <div className="text-sm">
          {userData?.adresses.length > 0 ? (
            <div>Adress hai</div>
          ) : (
            <div className="flex flex-row items-center gap-2  w-full bg-gray-100 border border-gray-200 rounded-md p-3">
                <MdErrorOutline className="relative -top-px" />
                No addresses added
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
