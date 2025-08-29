import Image from "next/image";
import Cube1 from "../assets/cube-helix 1.png";
import Cube2 from "../assets/cube.png";

const EverythingyouNeed = () => {
  const cardData = [
    {
      image: Cube1,
      title: "Integration ecosystem",
      description:
        "Enhance your productivity by connecting with your favorite tools, keeping all your essentials in one place",
    },
    {
      image: Cube2,
      title: "Goal setting and tracking",
      description:
        "Define and track your goals, breaking down objectives into achievable tasks to keep your targets in sight.",
    },
  ];

  return (
    <div className="relative bg-gradient-to-b from-[#FFFFFF] to-[#D2DCFF] flex flex-col items-center py-[6rem] px-4 sm:px-6 lg:px-12 gap-6">
      <span className="text-sm sm:text-base text-center border border-gray-300 py-1 px-3 rounded-lg">
        Everything you need
      </span>

      <h2 className="text-2xl sm:text-4xl lg:text-[3.75rem] text-center font-bold max-w-3xl">
        Streamlined for easy management
      </h2>

      <p className="text-base sm:text-lg lg:text-[1.2rem] text-center max-w-2xl mb-12">
        Enjoy customizable lists, team work tools, and smart tracking all in one
        place. Set tasks, get reminders, and see your progress simply and
        quickly.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-6xl">
        {cardData.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md p-6 sm:p-8 flex flex-col items-center text-center"
          >
            <Image
              src={card.image}
              alt={card.title}
              className="w-full max-w-[250px] h-48 object-contain mb-4"
              width={329}
              height={329}
            />
            <h2 className="text-lg sm:text-xl font-semibold mb-2">
              {card.title}
            </h2>
            <p className="text-gray-600 max-w-[40ch]">{card.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EverythingyouNeed;
