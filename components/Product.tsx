import Image from "next/image";
import ProductImage from "../assets/Product Image.png";
import Pyramid from "../assets/pyramid 1.png";
import Torus from "../assets/torus 1.png";
import bell from "../assets/bell.png";
import lock from "../assets/lock.png";
import Vector from "../assets/Vector.png";

const Product = () => {
  const features = [
    {
      logo: Vector, // yaha image import use ho raha
      title: "Integration ecosystem",
      description: "Track your progress and motivate your efforts everyday.",
    },
    {
      logo: Vector,
      title: "Goal setting and tracking",
      description: "Set and track goals with manageable task breakdowns.",
    },
    {
      logo: lock,
      title: "Secure data encryption",
      description: "Ensure your data’s safety with top-tier encryption.",
    },
    {
      logo: bell,
      title: "Customizable notifications",
      description: "Get alerts on tasks and deadlines that matter most.",
    },
  ];

  return (
    <div className="relative bg-gradient-to-b from-[#FFFFFF] to-[#D2DCFF] flex flex-col items-center pt-24 pb-16 px-4 gap-6 overflow-hidden">
      {/* Top Text */}
      <p className="text-[10px] text-center tracking-wide text-[#000000]/60">
        Boost your productivity
      </p>

     <h2 className="text-[3.75rem] leading-tight text-center font-bold max-w-[18ch] text-black">
  A more effective way <br />
  <span className="text-blue-500">to track progress</span>
</h2>


      <p className="text-[1.2rem] text-center max-w-[40ch] text-[#000000]/70">
        Effortlessly turn your ideas into a fully functional, responsive, no-code SaaS website in just minutes with the set of free components for Framer.
      </p>

      {/* Image Wrapper with Floating Shapes */}
      <div className="relative w-full max-w-[1100px] mt-8 mb-20">
        <Image
          src={ProductImage}
          alt="product image"
          width={1100}
          height={683}
          className="w-full h-auto z-10 relative"
        />

        {/* Torus (Left) */}
        <div className="absolute -left-28 top-1/2 -translate-y-1/2 z-20">
          <Image src={Torus} alt="torus" width={216} height={197} />
        </div>

        {/* Pyramid (Right) */}
        <div className="absolute -right-10 top-30 z-20">
          <Image src={Pyramid} alt="pyramid" width={216} height={197} />
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 px-8 w-full max-w-[1100px]">
        {features.map(({ logo, title, description }, idx) => (
          <div key={idx} className="flex flex-col items-start text-left">
            {/* Ab yaha image aa rahi hai */}
            <Image src={logo} alt={title} width={32} height={32} className="mb-2" />
            <h3 className="font-semibold text-[18px] mb-1">{title}</h3>
            <p className="text-[16px] mb-2 text-[#000000]/70">{description}</p>
            <button className="text-[#5B6CFF] text-[14px] font-medium underline">
              Learn more →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Product;
