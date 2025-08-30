import Image from "next/image";
import user1 from "../public/ellipse1.png"
import user2 from "../public/ellipse2.png";
import user3 from "../public/ellipse3.png";
import user4 from "../public/ellipse 4.png";
import user5 from "../public/ellipse5.png";
import user6 from "../public/ellipse6.png";
import user7 from "../public/ellipse 7.png"
import user8 from "../public/ellipse 8.png";
import user9 from "../public/ellipse 9.png";


const Testimonials = () => {
  return (
    <div className="bg-gradient-to-b from-[#FFFFFF] to-[#F9FAFB] py-16 px-6 text-center">
      {/* Heading */}
      <p className="text-sm text-gray-500 mb-2">Testimonials</p>
  <h2
  className="text-3xl font-bold mb-12"
  style={{ color: "#001354" }}
>
  What our users say
</h2>

      {/* Testimonials Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* First 3 faded cards */}
        <div className="bg-white shadow-sm rounded-xl p-6 text-left opacity-50">
          <p className="text-gray-600 mb-4">
            As a seasoned designer always on the lookout for innovative tools,
            Figma’s innovation instantly grabbed my attention.
          </p>
          <div className="flex items-center gap-3">
            <Image src={user1} alt="Alex Rivera" width={40} height={40} className="rounded-full" />
            <div>
              <h4 className="font-medium text-gray-900">Alex Rivera</h4>
              <p className="text-sm text-gray-500">@jamietechguru00</p>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-sm rounded-xl p-6 text-left opacity-50">
          <p className="text-gray-600 mb-4">
            I was amazed at how quickly our team was able to integrate this app
            into our daily workflow.
          </p>
          <div className="flex items-center gap-3">
            <Image src={user2} alt="Casey Jordan" width={40} height={40} className="rounded-full" />
            <div>
              <h4 className="font-medium text-gray-900">Casey Jordan</h4>
              <p className="text-sm text-gray-500">@caseyj</p>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-sm rounded-xl p-6 text-left opacity-50">
          <p className="text-gray-600 mb-4">
            Managing this app for our team has streamlined our project
            management and improved communication across the board.
          </p>
          <div className="flex items-center gap-3">
            <Image src={user3} alt="Jordan Potts" width={40} height={40} className="rounded-full" />
            <div>
              <h4 className="font-medium text-gray-900">Jordan Potts</h4>
              <p className="text-sm text-gray-500">@pixeldesign</p>
            </div>
          </div>
        </div>

        {/* Visible cards */}
        <div className="bg-white shadow-sm rounded-xl p-6 text-left">
          <p className="text-gray-600 mb-4">
            Our team’s productivity has skyrocketed since we started using this
            tool.
          </p>
          <div className="flex items-center gap-3">
            <Image src={user4} alt="Josh Smith" width={40} height={40} className="rounded-full" />
            <div>
              <h4 className="font-medium text-gray-900">Josh Smith</h4>
              <p className="text-sm text-gray-500">@joshsmith</p>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-sm rounded-xl p-6 text-left">
          <p className="text-gray-600 mb-4">
            Planning and executing events has never been smoother. This app
            helps me keep track of all the moving parts, ensuring nothing slips
            through the cracks.
          </p>
          <div className="flex items-center gap-3">
            <Image src={user5} alt="Taylor Kim" width={40} height={40} className="rounded-full" />
            <div>
              <h4 className="font-medium text-gray-900">Taylor Kim</h4>
              <p className="text-sm text-gray-500">@taylorkim</p>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-sm rounded-xl p-6 text-left">
          <p className="text-gray-600 mb-4">
            With this app, we can easily assign tasks, track progress, and
            manage documents all in one place.
          </p>
          <div className="flex items-center gap-3">
            <Image src={user6} alt="Sam Dawson" width={40} height={40} className="rounded-full" />
            <div>
              <h4 className="font-medium text-gray-900">Sam Dawson</h4>
              <p className="text-sm text-gray-500">@scientistnotetips</p>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-sm rounded-xl p-6 text-left">
          <p className="text-gray-600 mb-4">
            This app has completely transformed how I manage my projects and
            deadlines.
          </p>
          <div className="flex items-center gap-3">
            <Image src={user7} alt="Megan Lee" width={40} height={40} className="rounded-full" />
            <div>
              <h4 className="font-medium text-gray-900">Megan Lee</h4>
              <p className="text-sm text-gray-500">@organizewithz</p>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-sm rounded-xl p-6 text-left">
          <p className="text-gray-600 mb-4">
            The customizability and integration capabilities of this app are
            top-notch.
          </p>
          <div className="flex items-center gap-3">
            <Image src={user8} alt="Riley Smith" width={40} height={40} className="rounded-full" />
            <div>
              <h4 className="font-medium text-gray-900">Riley Smith</h4>
              <p className="text-sm text-gray-500">@rileysmith</p>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-sm rounded-xl p-6 text-left">
          <p className="text-gray-600 mb-4">
            Its user-friendly interface and rich features support our success.
          </p>
          <div className="flex items-center gap-3">
            <Image src={user9} alt="Casey Harper" width={40} height={40} className="rounded-full" />
            <div>
              <h4 className="font-medium text-gray-900">Casey Harper</h4>
              <p className="text-sm text-gray-500">@casey09</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
