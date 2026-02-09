import { useState } from "react";
import { Link } from "react-router";

export default function Header() {
  const [openProfile, setOpenProfile] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);

  return (
<nav className="sticky top-0 z-50 header-bg shadow-sm border-b">
  <div className="mx-auto max-w-7xl px-4">
    <div className="flex h-16 items-center justify-between">
      
      {/* Left: Logo */}
      <Link to={"/"} data-aos="fade-up-right" className="animate-fadeIn flex items-center gap-2">
        <span className="text-xl font-bold text-primary neutral-text">StudyCircle</span>
      </Link>

      {/* Center: Search (hidden on mobile) */}
      <div className="hidden md:flex flex-1 justify-center px-6">
        <input
          type="text"
          placeholder="Search resources, topics..."
          className="w-full max-w-md rounded-full border primary px-4 py-2 text-sm outline-none focus:info"
        />
      </div>

      {/* Right: Desktop Nav */}
      <div className="hidden md:flex items-center gap-6">
        <Link to={"/"} className="text-sm font-medium neutral-text text-primary hover:text-blue-100">
          Home
        </Link>
        <Link to={"/resources"} className="text-sm font-medium neutral-text text-primary hover:text-blue-100">
          Resources
        </Link>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setOpenProfile(!openProfile)}
            className="flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-200"
          >
            Parvej
            <span className="text-xs">▾</span>
          </button>

          {openProfile && (
            <div className="absolute right-0 mt-2 w-40 rounded-lg border bg-accent-content shadow-md">
              <a href="/profile" className="block px-4 py-2 text-sm hover:bg-gray-800">
                My Profile
              </a>
              <a href="/settings" className="block px-4 py-2 text-sm hover:bg-gray-800">
                Settings
              </a>
              <button className="block w-full px-4 py-2 text-left text-sm text-red-500 hover:bg-gray-800">
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setOpenMenu(!openMenu)}
        className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-gray-600 hover:bg-gray-100"
      >
        ☰
      </button>
    </div>
  </div>

  {/* Mobile Menu */}
  {openMenu && (
    <div className="md:hidden border-t transition-all bg-white px-4 py-3 space-y-2">
      <a href="/home" className="block text-sm text-gray-700 hover:text-blue-600">
        Home
      </a>
      <a href="/resources" className="block text-sm text-gray-700 hover:text-blue-600">
        Resources
      </a>
      <a href="/profile" className="block text-sm text-gray-700 hover:text-blue-600">
        Profile
      </a>
      <a href="/settings" className="block text-sm text-gray-700 hover:text-blue-600">
        Settings
      </a>
      <button className="block w-full text-left text-sm text-red-500 hover:text-red-600">
        Logout
      </button>
    </div>
  )}
</nav>

  );
}
