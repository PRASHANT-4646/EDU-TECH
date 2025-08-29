import Image from "next/image";
import Emojis from "../assets/emojistar 1.png";
import Helix from "../assets/helix2 1.png";

const SignUp = () => {
  return (
    <div className="relative bg-gradient-to-b from-[#FFFFFF] to-[#D2DCFF] py-20 px-6 flex flex-col items-center text-center overflow-hidden">
      <div className="absolute left-50 top-5">
        <Image src={Emojis} width={200} height={200} alt="star image" />
      </div>
      <div className="absolute right-50 top-10">
        <Image src={Helix} width={200} height={200} alt="helix image" />
      </div>
      <h1 className="text-4xl font-bold mb-4 text-gray-900">
        Sign up for free today
      </h1>
      <p className="text-lg text-gray-600 max-w-xl mb-6">
        Celebrate the joy of accomplishment with an app designed to track your
        progress and motivate your efforts.
      </p>
      <div className="flex gap-4">
        <button className="bg-neutral-900 text-white px-6 py-2 rounded-md font-medium hover:bg-neutral-800 transition">
          Get for free
        </button>
        <button className="px-6 py-2 font-medium flex items-center gap-1 text-gray-800 hover:text-black">
          Learn more →
        </button>
      </div>
    </div>
  );
};

export default SignUp;
