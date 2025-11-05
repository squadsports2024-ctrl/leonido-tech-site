'use client'
import React, { useState } from "react";

import Link from "next/link";
import { links } from "./Mylinks";

const NavLinks = ({ open, setOpen }) => {
  const [heading, setHeading] = useState("");
  const [subHeading, setSubHeading] = useState("");
  return (
    <>
      {links.map((link, index) => (
        <div key={index}>
          <div className="text-left relative md:cursor-pointer group py-5 lg:py-0">
            <div class="relative">
              <div class="text-box relative">
                <h1
                  className=" relative text-[14px]  flex justify-between items-center md:pr-0 pr-5 transition-transform duration-500 ease-in-out group"
                  onClick={() => {
                    heading !== link.name ? setHeading(link.name) : setHeading("");
                    setSubHeading("");
                  }}
                >
                  {link.name}
                  <span className="text-xl md:mt-1 md:ml-2 md:block hidden group-hover:rotate-180 transition-transform duration-500 ease-in-out">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="5.5" stroke="currentColor" data-slot="icon" className="w-2.5 h-2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                    </svg>
                  </span>
                </h1>
              </div>

            </div>
            <div class="absolute bottom-[-10px] left-0 bg-orange-500 h-[3px] w-0 transition-all duration-300 group-hover:w-full"></div>
            {link.submenu && (
              <div>
                <div className="top-15  hidden group-hover:md:block fixed hover:md:block">
                  <div className="py-3">
                    {/* <div
                      className="w-4 h-4 left-3 absolute 
                    mt-1 bg-white rotate-45"
                    ></div> */}
                  </div>
                  <div className="bg-white shadow-2xl p-5 grid grid-flow-col auto-cols-max rounded-md gap-10 ">
                    {link.sublinks.map((mysublinks, index) => (
                      <div key={index}>
                        <h1 className="text-lg text-black font-semibold">
                          {mysublinks.Head}
                        </h1>
                        {mysublinks.sublink.map((slink, index) => (
                          <li key={index} className="text-sm text-gray-600 my-2.5 hover:text-orange-600" >
                            <Link
                              href={slink.link}
                              className="hover:text-primary"
                            >
                              {slink.name}
                            </Link>
                          </li>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>


          {/* Mobile menus */}
          <div
            className={`
            ${heading === link.name ? "md:hidden" : "hidden"}
          `}
          >
            {/* sublinks */}
            {link.sublinks.map((slinks, index) => (
              <div key={index}>
                <div>
                  <h1
                    onClick={() =>
                      subHeading !== slinks.Head
                        ? setSubHeading(slinks.Head)
                        : setSubHeading("")
                    }
                    className="py-4 pl-7 font-semibold md:pr-0 pr-5 flex justify-between items-center text-black"
                  >
                    {slinks.Head}

                    <span className="text-xl md:mt-1 md:ml-2 inline text-black ">
                      {subHeading === slinks.Head
                        ? <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" data-slot="icon" className="w-3 h-3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
                        </svg>

                        : <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" data-slot="icon" className="w-3 h-3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                        </svg>
                      }
                    </span>
                  </h1>
                  <div
                    className={`${subHeading === slinks.Head ? "md:hidden" : "hidden"
                      }`}
                  >
                    {slinks.sublink.map((slink, index) => (
                      <li key={index} className="py-3 pl-14 text-black" onClick={() => setOpen(!open)}>
                        <Link href={slink.link}>{slink.name}</Link>
                      </li>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
};

export default NavLinks;
