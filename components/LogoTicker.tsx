import Aceme from "../public/acme 1 (1).png";
import Quantum from "../public/quantum 1.png";
import Echo from "../public/echo 1.png";
import Celestia from "../public/celestia 1.png";
import Pulse from "../public/pulse 1.png";
import Apex from "../public/apex 1.png";
import Image from "next/image";

const LogoTicker = () => {
  const logos = [Aceme, Quantum, Echo, Celestia, Pulse, Apex];

  return (
    <div className="w-full py-8 px-4 bg-white">
      <div className="flex flex-wrap justify-around  gap-4 opacity-70 grayscale">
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
