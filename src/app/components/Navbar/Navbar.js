'use client'
import React, { useState } from "react";
import Logo from "../../assets/svg/leonidoLogo.svg";
// import Button from "../Button";
import Link from "next/link";
import Image from "next/image";
import NavLinks from "./NavLinks";
const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <nav className="bg-indigo-950 text-black  shadow-xl w-full z-50 fixed">
      <div className="flex container  py-3 mx-auto items-center font-medium justify-between">
        <div className={`z-50  py-2 md:w-auto w-full flex justify-between ${open && "border-b-4" }`}>
          {/* <Image src={Logo} alt="logo" className="md:cursor-pointer h-9" /> */}
          <a className="flex flex-col p-0 " href='/'>
            <span className="text-orange-600 text-3xl font-['Monoton']  tracking-widest">LEONIDO</span>
            {/* <span className={`${!open ? "text-white" :"text-black"} text-lg font-semibold font-['Oxanium'] tracking-widest`}>Technologies</span> */}
          </a>
          <div className={`text-3xl md:hidden my-auto ${!open ? "text-white" : " text-black"}`} onClick={() => setOpen(!open)}>
            <button className={`'lg:hidden px-3 '${!open && "rotate-180 transition-transform duration-500 ease-in-out "}`}>
              {!open ?
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
                :
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" data-slot="icon" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              }

            </button>
          </div>
        </div>
        <ul className="md:flex hidden text-white capitalize items-center gap-8 font-[Poppins]">
          <NavLinks />
        </ul>
        <div className="md:block hidden">
          <div className='hidden lg:flex text-white flex-col'>
            <p className='flex'>
              <span className='px-2'><svg width="20" height="22" viewBox="0 0 25 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path id="Vector" d="M5.02778 9.8135C7.02778 13.134 10.25 15.8443 14.1806 17.5456L17.2361 14.9643C17.6111 14.6475 18.1667 14.5419 18.6528 14.6827C20.2083 15.1169 21.8889 15.3515 23.6111 15.3515C24.375 15.3515 25 15.8795 25 16.5248V20.6197C25 21.265 24.375 21.793 23.6111 21.793C10.5694 21.793 0 12.8641 0 1.84671C0 1.20139 0.625 0.673401 1.38889 0.673401H6.25C7.01389 0.673401 7.63889 1.20139 7.63889 1.84671C7.63889 3.31335 7.91667 4.72133 8.43056 6.03543C8.58333 6.44609 8.47222 6.90368 8.08333 7.23221L5.02778 9.8135Z" fill="white" />
              </svg>
              </span>
              +91 97901 11176</p>
            <p className='flex pt-1'><span className='px-2' ><svg width="20" height="21" viewBox="0 0 26 21" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path id="Vector" d="M23 0.577881H3C1.3 0.577881 0 2.02291 0 3.91256V17.2513C0 19.1409 1.3 20.5859 3 20.5859H23C24.7 20.5859 26 19.1409 26 17.2513V3.91256C26 2.02291 24.7 0.577881 23 0.577881ZM23.8 17.6959L16 11.4712L13 13.6943L9.9 11.4712L2.2 17.6959L8.5 10.4707L0.8 3.8014L13 11.1377L25.1 3.91256L17.5 10.5819L23.8 17.6959Z" fill="white" />
            </svg>
            </span><a href="mailto:support@leonidotech.com"> support@leonidotech.com</a></p>
          </div>
        </div>

        {/* Mobile nav */}
        <ul
          className={`
        md:hidden bg-white fixed w-full top-0 overflow-y-auto bottom-0 py-24 pl-4
        duration-500 ${open ? "left-0" : "left-[-100%]"}
        `}
        >
          <NavLinks open={open} setOpen={setOpen} />
          <div  className="py-5 ">
            <div className=' lg:flex flex-col text-black'>
              <p className='flex '>
                <span className='px-2'><svg width="20" height="22" viewBox="0 0 25 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path id="Vector" d="M5.02778 9.8135C7.02778 13.134 10.25 15.8443 14.1806 17.5456L17.2361 14.9643C17.6111 14.6475 18.1667 14.5419 18.6528 14.6827C20.2083 15.1169 21.8889 15.3515 23.6111 15.3515C24.375 15.3515 25 15.8795 25 16.5248V20.6197C25 21.265 24.375 21.793 23.6111 21.793C10.5694 21.793 0 12.8641 0 1.84671C0 1.20139 0.625 0.673401 1.38889 0.673401H6.25C7.01389 0.673401 7.63889 1.20139 7.63889 1.84671C7.63889 3.31335 7.91667 4.72133 8.43056 6.03543C8.58333 6.44609 8.47222 6.90368 8.08333 7.23221L5.02778 9.8135Z" fill="black" />
                </svg>
                </span>
                +91 97901 11176</p>
              <p className='flex pt-1'><span className='px-2' ><svg width="20" height="21" viewBox="0 0 26 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path id="Vector" d="M23 0.577881H3C1.3 0.577881 0 2.02291 0 3.91256V17.2513C0 19.1409 1.3 20.5859 3 20.5859H23C24.7 20.5859 26 19.1409 26 17.2513V3.91256C26 2.02291 24.7 0.577881 23 0.577881ZM23.8 17.6959L16 11.4712L13 13.6943L9.9 11.4712L2.2 17.6959L8.5 10.4707L0.8 3.8014L13 11.1377L25.1 3.91256L17.5 10.5819L23.8 17.6959Z" fill="black" />
              </svg>
              </span> <a href="mailto:support@leonidotech.com"> support@leonidotech.com</a></p>
            </div>
          </div>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
