import Image from "next/image";
import Visual from "../assets/Visual.png";
import Cylinder from "../assets/Cylinder1.png";

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-b from-[#EAEEFE] to-[#183EC2] px-8 py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">

        {/* Left: Text */}
        <div className="max-w-xl z-10">
          <span className="inline-block text-sm text-gray-800 bg-white border border-gray-200 rounded-lg px-3 py-1 mb-4">
            Version 2.0 is here
          </span>

      <h1 className="text-[5.625rem] leading-[1.05] font-bold text-black mb-6">
  Pathway to <br /> 
  <span className="text-blue-600">productivity</span>
</h1>


          <p className="text-[1.34rem] text-gray-800 mb-8 max-w-md">
            Celebrate the joy of accomplishment with an app designed to track your progress, motivate your efforts, and celebrate your successes.
          </p>

          <div className="flex gap-4">
            <button className="bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-900">
              Get for free
            </button>
            <button className="text-black text-lg font-medium hover:underline">
              Learn more
            </button>
          </div>
        </div>

        {/* Right: Image + Floating Cylinder */}
        <div className=" w-full max-w-[600px] flex justify-center items-center z-10">
          {/* Cylinder floating above */}
          <Image
            src={Cylinder}
            alt="Cylinder"
            width={200}
            height={200}
            className="absolute top-20 left-[40vw] z-20"
          />

          {/* Main Visual */}
          <Image
            src={Visual}
            alt="Visual"
            width={500}
            height={500}
            className="w-[32rem] h-[32rem] object-contain z-10"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
