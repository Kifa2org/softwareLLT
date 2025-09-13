import React, { useState } from 'react';
import LLTlogo from "../assets/Logo-LLTW.webp"
import { GrShieldSecurity } from "react-icons/gr";
import { SiCisco } from "react-icons/si";
import { AiFillSlackCircle } from "react-icons/ai";
import { FaCode } from "react-icons/fa";
import { AiFillShop } from "react-icons/ai";
import { FiCloud } from "react-icons/fi";
import { FaUserSecret, FaNetworkWired, FaGlobe } from 'react-icons/fa';
import { MdOutlineLan, MdSecurity } from 'react-icons/md';

import { GiSpy } from 'react-icons/gi';
import { SiHackthebox } from 'react-icons/si';
import { HiOutlineServerStack } from 'react-icons/hi2';
import { BiShieldQuarter } from 'react-icons/bi';

const Navigation = () => {
  const [offcanvasOpen, setOffcanvasOpen] = useState(false);
  const [cyberDropdownOpen, setCyberDropdownOpen] = useState(false);
  const [ciscoDropdownOpen, setCiscoDropdownOpen] = useState(false);
  const [checkpointDropdownOpen, setCheckpointDropdownOpen] = useState(false);


  const toggleOffcanvas = () => {
    setOffcanvasOpen(!offcanvasOpen);
  };

  const closeOffcanvas = () => {
    setOffcanvasOpen(false);
    setCyberDropdownOpen(false);
    setCiscoDropdownOpen(false);
  };

  const toggleCyberDropdown = () => {
    setCyberDropdownOpen(!cyberDropdownOpen);
    setCiscoDropdownOpen(false);
    setCheckpointDropdownOpen(false);
  };

  const toggleCiscoDropdown = () => {
    setCiscoDropdownOpen(!ciscoDropdownOpen);
    setCyberDropdownOpen(false);
    setCheckpointDropdownOpen(false);
  };

  const toggleCheckpointDropdown = () => {
    setCheckpointDropdownOpen(!checkpointDropdownOpen);
    setCyberDropdownOpen(false);
    setCiscoDropdownOpen(false);
  };

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="bg-gray-900 text-white shadow-md fixed w-full z-50">
        <div className="container mx-auto px-6 py-5 flex items-center justify-between">
          <div className="text-2xl font-bold flex text-white-600 cursor-pointer">
            <img src={LLTlogo} alt="LLT" className='rounded-md me-2' srcSet="" style={{ height: "2rem", width: "2rem" }} />
            LLTTech Solutions
          </div>
          <ul className="hidden md:flex space-x-8 font-semibold">
            <li className="hover:text-red-600 cursor-pointer"><a href="/">Home</a></li>
            <li className="hover:text-red-600 cursor-pointer"><a href="/services">Services</a></li>
            <li className="hover:text-red-600 cursor-pointer"><a href="/about">About</a></li>
            <li className="hover:text-red-600 cursor-pointer"><a href="/contact">Contact</a></li>
          </ul>
          <div className="md:hidden">
            <button onClick={toggleMobileMenu} className="focus:outline-none">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden bg-gray-900 text-white pl-4 space-y-4 z-40 shadow-md">
          <a href="/" className="block hover:text-red-600 pt-20" onClick={closeMobileMenu}>Home</a>
          <a href="/services" className="block hover:text-red-600" onClick={closeMobileMenu}>Services</a>
          <a href="/about" className="block hover:text-red-600" onClick={closeMobileMenu}>About</a>
          <a href="/contact" className="block hover:text-red-600 pb-4" onClick={closeMobileMenu}>Contact</a>
        </div>
      )}


    </>
  );
};

export default Navigation;
