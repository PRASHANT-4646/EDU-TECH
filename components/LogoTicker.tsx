import Aceme from "../assets/acme 1 (1).png";
import Quantum from "../assets/quantum 1.png";
import Echo from "../assets/echo 1.png";
import Celestia from "../assets/celestia 1.png";
import Pulse from "../assets/pulse 1.png";
import Apex from "../assets/apex 1.png";
import Image from "next/image";

const LogoTicker = () => {
  const logos = [Aceme, Quantum, Echo, Celestia, Pulse, Apex];

  return (
    <div className="w-full py-8 px-4 bg-white">
      <div className="flex flex-wrap justify-center items-center gap-12 opacity-70 grayscale">
        {logos.map((logo, idx) => (
          <div key={idx} className="flex-shrink-0">
            <Image
              src={logo}
              alt={`Logo ${idx}`}
              width={100}
              height={40}
              className="object-contain w-[100px] h-auto"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogoTicker;
