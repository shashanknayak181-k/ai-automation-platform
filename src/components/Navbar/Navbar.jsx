import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0F14]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        {/* Logo */}
        <h1 className="heading cursor-pointer text-2xl font-bold text-white">
          AI<span className="text-[#FFC801]">OS</span>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden items-center gap-10 text-sm font-medium text-gray-300 md:flex">
          <li className="cursor-pointer transition hover:text-[#FFC801]">
            Home
          </li>

          <li className="cursor-pointer transition hover:text-[#FFC801]">
            Features
          </li>

          <li className="cursor-pointer transition hover:text-[#FFC801]">
            Pricing
          </li>

          <li className="cursor-pointer transition hover:text-[#FFC801]">
            Testimonials
          </li>
        </ul>

        {/* Desktop Button */}
        <button className="hidden rounded-xl bg-[#FFC801] px-6 py-3 font-semibold text-black transition duration-300 hover:bg-[#FF9932] md:block">
          Get Started
        </button>

        {/* Mobile Menu Button */}
        <button
          className="text-white md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-[#0B0F14] md:hidden">
          <ul className="flex flex-col items-center gap-6 py-8 text-gray-300">
            <li className="cursor-pointer hover:text-[#FFC801]">Home</li>
            <li className="cursor-pointer hover:text-[#FFC801]">Features</li>
            <li className="cursor-pointer hover:text-[#FFC801]">Pricing</li>
            <li className="cursor-pointer hover:text-[#FFC801]">
              Testimonials
            </li>

            <button className="mt-2 rounded-xl bg-[#FFC801] px-6 py-3 font-semibold text-black hover:bg-[#FF9932]">
              Get Started
            </button>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;