export default function Navbar() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-[#EAEEFE] px-8 py-4 flex justify-between items-center shadow-sm">
      
      {/* Logo */}
      <h1 className="font-bold text-[1.1rem] tracking-tight">Edu-Tech</h1>

      {/* Navigation + Button */}
      <div className="flex items-center gap-6 text-sm text-gray-700">
        <span className="hover:text-black transition">About</span>
        <span className="hover:text-black transition">Features</span>
        <span className="hover:text-black transition">Customers</span>
        <span className="hover:text-black transition">Updates</span>
        <span className="hover:text-black transition">Help</span>
        <button className="bg-black text-white px-4 py-1.5 rounded-md text-sm hover:bg-gray-900 transition">
          Get for free
        </button>
      </div>
    </div>
  );
}
