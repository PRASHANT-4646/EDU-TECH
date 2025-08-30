export default function Navbar() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center bg-[#EAEEFE] ">
      {/* Container with fixed width */}
      <div className="w-[1200px] h-[81px] px-5 flex justify-between items-center">
        
        {/* Logo (Edu-Tech) */}
        <h1 className="font-bold text-[1.1rem] tracking-tight w-[138px] h-[41px] flex items-center">
          Edu-Tech
        </h1>

        {/* Navigation + Button */}
        <div className="flex items-center gap-[24px] w-[524px] h-[39px]">
          <span className="w-[45px] h-[23px] hover:text-black transition text-gray-700">
            About
          </span>
          <span className="w-[65px] h-[23px] hover:text-black transition text-gray-700">
            Features
          </span>
          <span className="w-[81px] h-[23px] hover:text-black transition text-gray-700">
            Customers
          </span>
          <span className="w-[63px] h-[23px] hover:text-black transition text-gray-700">
            Updates
          </span>
          <span className="w-[35px] h-[23px] hover:text-black transition text-gray-700">
            Help
          </span>

          {/* CTA Button */}
          <button
            className="w-[115px] h-[39px] bg-black text-white text-sm rounded-[10px] 
                       flex items-center justify-center gap-[4px] 
                       px-[15px] py-[10px] 
                       hover:bg-gray-900 transition"
          >
            Get for free
          </button>
        </div>
      </div>
    </div>
  );
}
