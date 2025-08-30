import Image from "next/image";
import Emojis from "../public/emojistar 1.png";
import Helix from "../public/helix2 1.png";

const SignUp = () => {
  return (
 <div className="relative w-[1200px] h-[472px] w-full bg-gradient-to-b from-[#FFFFFF] to-[#D2DCFF] flex flex-col items-center justify-center text-center overflow-hidden rounded-xl">

      {/* ⭐ Left Emoji Image */}
      <div className="absolute -top-[7px] left-[15px]">
        <Image src={Emojis} width={362} height={362} alt="star image" />
      </div>

      {/* 🔄 Right Helix Image */}
      <div className="absolute top-[113px] left-[838px]">
        <Image src={Helix} width={363} height={363} alt="helix image" />
      </div>

     {/* Text Content Wrapper */}
<div className="w-[540px] h-[206px] flex flex-col items-center text-center gap-[40px]">
  
 {/* Heading + Paragraph Wrapper */}
<div className="w-[540px] h-[126px] flex flex-col items-center text-center gap-[20px]">
  <h1 className="text-[32px] font-bold text-gray-900 leading-tight"   style={{ color: "#001354" }}>
    Sign up for free today
  </h1>

  <p className="text-lg text-gray-600 leading-relaxed"   style={{ color: "#101D3E" }}>
    Celebrate the joy of accomplishment with an app designed to track your
    progress and motivate your efforts.
  </p>
</div>


  {/* Buttons */}
<div className="w-[240px] h-[40px] flex justify-center items-center gap-[17px]">
  <button className="w-[115px] h-[40px] bg-neutral-900 text-white rounded-md font-medium hover:bg-neutral-800 transition">
    Get for free
  </button>
  <button className="w-[115px] h-[40px] font-medium flex items-center justify-center gap-1 text-gray-800 hover:text-black">
    Learn more →
  </button>
</div>

</div>

    </div>
  );
};

export default SignUp;
