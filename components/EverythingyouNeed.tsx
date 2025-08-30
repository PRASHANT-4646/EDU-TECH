import Image from "next/image";
import Cube1 from "../public/cube-helix 1.png";
import Cube2 from "../public/cube.png";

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
     <div
  className="flex flex-col items-center"
  style={{
    width: "540px",
    height: "289px",
    gap: "20px",
    opacity: 1,
  }}
>
  {/* Badge */}
<span
  className="text-center text-sm sm:text-base"
  style={{
    width: "165px",
    height: "27px",
    opacity: 1,
    borderRadius: "10px",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "#2222221A",
    paddingTop: "10px",
    paddingRight: "13px",
    paddingBottom: "10px",
    paddingLeft: "13px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    whiteSpace: "nowrap", // prevent line break
  }}
>
  Everything you need
</span>


<div
  className="flex flex-col items-center"
  style={{
    width: "540px",
    height: "242px",
    gap: "20px",
    opacity: 1,
  }}
>
  {/* Heading */}
<h2
  className="text-center font-bold"
  style={{
    width: "540px",
    height: "123px",
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 700,
    fontSize: "54px",
    lineHeight: "60px",
    letterSpacing: "-6%",
    textAlign: "center",
    opacity: 1,
  }}
>
  <span style={{ color: "#000000" }}>Streamlined for easy </span>
  <span style={{ color: "#001354" }}>management</span>
</h2>


  {/* Paragraph */}
  <p className="text-base sm:text-lg lg:text-[1.2rem] text-center max-w-2xl mb-12">
    Enjoy customizable lists, team work tools, and smart tracking all in one
    place. Set tasks, get reminders, and see your progress simply and quickly.
  </p>
</div>

</div>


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
