'use client'
import { useEffect, useState } from "react";
import BannerCoreValue from "../assets/img/EcomEnabeler/BannerCoreValue.png";
import ShopDigita from "../assets/img/EcomEnabeler/ShopDigita.png";

import EcomImg from "../assets/img/EcomImg.png";
import EcomImg2 from "../assets/img/Digital.png";
import EcomImg3 from "../assets/img/EcomComplete.png";
import EcomImg4 from "../assets/img/postman.png";
import EcomImg5 from "../assets/img/orderManagment.png";
import EcomImg11 from "../assets/img/e-commerce-shop-online.png";
import AnaliticImg from "../assets/img/Shop-Digitalization.jpg";
import Image from "next/image";
import Link from "next/link";
import Footer from "../components/footer";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { BulletSvg, HeroSvgOne } from "../assets/svg";

export default function Ecom() {
  const [selectedImage, setSelectedImage] = useState(0);

  const handleButtonHover = (imageIndex) => {
    setSelectedImage(imageIndex);
  };
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    })
  }, []);


  const images = [
    EcomImg,
    EcomImg4,
    EcomImg2,
    EcomImg3,
    EcomImg5,
  ];

  return (
    <>

      {/* // -hero start----------------------------------------------------------------------------- */}
      <section className="bg-white text-gray-800 mb-10 pt-10">
        <div className=" text-black mx-auto mb-20">
          <div className="flex">
            <div className="w-full flex flex-col lg:px-32 my-auto py-5 lg:w-1/2 ">
              <h2 data-aos="zoom-in-up"
                data-aos-offset="100"
                data-aos-duration="600" className="text-3xl text-center lg:text-left lg:text-5xl font-normal">
                E Commerce Enabler
              </h2>
              <p data-aos="zoom-in-up"
                data-aos-offset="100"
                data-aos-duration="600" className="my-5 text-center lg:text-left text-lg text-gray-500">
                End to End Solution
              </p>
              <div data-aos="zoom-in-up"
                data-aos-offset="100"
                data-aos-duration="600" className="flex justify-center lg:justify-start lg:left ">
                <Link href={"#"} className="bg-indigo-50 px-5 py-3 rounded hover:bg-indigo-800 hover:text-white">
                  Explore Us
                </Link>
              </div>

            </div>
            <div className="w-1/2 hidden lg:flex rounded-e-2xl rounded-md  rounded-tl-[20rem] bg-gray-200  lg:px-20 justify-end">
              <HeroSvgOne style={{ fontSize: 650 }} />
            </div>
          </div>
        </div>


        <div className="container text-black mx-auto flex flex-col ">
          <div className="flex w-full flex-col lg:px-20 px-2" >
            <div className="py-3 w-full bg-indigo-950 text-center ">
              <p className="text-white text-[35px] font-semibold font-['Nunito'] leading-[42px]" >Our Services</p>
            </div>
            <div className="flex lg:p-20 p-5 bg-indigo-50 lg:flex-row flex-col w-full">
              <div className="lg:w-3/5 w-full">
                <h1 className="lg:text-xl text-md  font-medium pb-2 flex"><svg width="20" height="25" className="me-2" viewBox="0 0 27 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g id="Group">
                    <path id="Vector" d="M11.4747 3.50355L8.67584 1.41664C8.28485 1.12506 7.80362 0.978573 7.31545 1.00254C6.82728 1.0265 6.3629 1.2194 6.0027 1.54785L1.67874 5.4884C1.24613 5.88204 0.999977 6.43813 0.999977 7.02234V11.8345C0.999977 14.3338 3.09492 16 5.18986 16H14.1677C16.5623 16 16.5623 12.8759 14.1677 12.8759H13.5696" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                    <path id="Vector_2" d="M15.3708 13H17.5965C20.565 13 20.565 10 17.5965 10H15.3708H18.6172C21.5857 10 21.5857 7 18.6172 7H15.3708H23.8127C24.3291 6.99973 24.8242 6.84158 25.1892 6.56031C25.5542 6.27903 25.7593 5.89765 25.7593 5.5C25.7593 5.10218 25.5541 4.72064 25.1888 4.43934C24.8235 4.15804 24.328 4 23.8114 4L8.87801 4" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  </g>
                </svg>
                  Includes end-to-end e-commerce enablement like</h1>

                <div className="ps-10 pb-2">
                  <ul class="list-inside list-disc">
                    <li> Online store creation</li>
                    <li>Multiple market place listing</li>
                    <li> Official store management</li>
                    <li>  Digital marketing</li>
                    <li> Creative content creation services</li>
                    <li> Customer service management</li>
                    <li> Fulfillment arrangement also delivering products through
                      3PL partners are common required for an enabler</li>
                  </ul>

                </div>

                <h1 className="lg:text-xl text-md font-medium flex"><svg width="30" height="30" className="me-2" viewBox="0 0 27 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g id="Group">
                    <path id="Vector" d="M11.4747 3.50355L8.67584 1.41664C8.28485 1.12506 7.80362 0.978573 7.31545 1.00254C6.82728 1.0265 6.3629 1.2194 6.0027 1.54785L1.67874 5.4884C1.24613 5.88204 0.999977 6.43813 0.999977 7.02234V11.8345C0.999977 14.3338 3.09492 16 5.18986 16H14.1677C16.5623 16 16.5623 12.8759 14.1677 12.8759H13.5696" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                    <path id="Vector_2" d="M15.3708 13H17.5965C20.565 13 20.565 10 17.5965 10H15.3708H18.6172C21.5857 10 21.5857 7 18.6172 7H15.3708H23.8127C24.3291 6.99973 24.8242 6.84158 25.1892 6.56031C25.5542 6.27903 25.7593 5.89765 25.7593 5.5C25.7593 5.10218 25.5541 4.72064 25.1888 4.43934C24.8235 4.15804 24.328 4 23.8114 4L8.87801 4" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  </g>
                </svg>
                  We also support digitalization through serving the POS
                  hardware & other customized software</h1>

              </div>
              <div className="lg:w-2/5 w-full flex justify-center  ">
                <Image alt="EcomBanner" className=" rounded-[10px]" src={EcomImg11} />

              </div>

            </div>

          </div>
        </div>
      </section>
      {/* // -hero End----------------------------------------------------------------------------- */}

      <section className="bg-white text-gray-800  pt-10">
        <div className=" text-black mx-auto flex flex-col  py-24 bgimge" >
          <div className="flex relative ">
            <Image
              loading="lazy"
              alt={`BannerCoreValue`}
              src={BannerCoreValue}
              className="object-cover w-full h-full hidden lg:flex "
            />
            <div className="absolute inset-0 bg-gray-900 opacity-40"></div>
            <div className="text-white absolute inset-0 flex items-center justify-center flex-col ">
              <h1 className="text-4xl font-bold text-orange-600">Vending Machine</h1>
              <p className="text-lg font-normal text-center lg:w-1/4 py-5">Customer Satisfaction is our reward</p>
            </div>
            <div className="flex  relative lg:absolute px-5 justify-center flex-col lg:flex-row inset-0 border border-white gap-20 mx-auto items-end py-10">
              <div className="bg-white p-5 lg:w-96 shadow-md rounded-md border border-gray-200">
                <h6 className="pb-5 text-xl font-semibold">Accountability</h6>
                <p>We are responsible to provide best in
                  class service our customers</p>
              </div>
              <div className="bg-white p-5 lg:w-96 shadow-md rounded-md border border-gray-200">
                <h6 className="pb-5 text-xl font-semibold">Passionate</h6>
                <p>We are passionate to help businesses
                  to achieve their goals</p>
              </div>
              <div className="bg-white p-5 lg:w-96 shadow-md rounded-md border border-gray-200">
                <h6 className="pb-5 text-xl font-semibold">Integrity</h6>
                <p>We promise to provide consistent and
                  valuable service to our customers</p>
              </div>
            </div>
          </div>

          <div className="flex relative overflow-hidden flex-col">
            <Image
              loading="lazy"
              alt={`ShopDigita`}
              src={ShopDigita}
              className="object-cover w-full h-full hidden lg:flex"
            />
            <div className="lg:absolute inset-0 bg-gray-900 opacity-40"></div>
            <div className="text-white lg:absolute inset-0 flex items-center justify-start flex-col pt-10 lg:pt-20 border border-red-600">
              <h1 className="text-4xl font-bold text-orange-600">Shop Digitalization</h1>
              <p className="text-lg font-normal text-center lg:w-1/4 lg:py-5 text-black lg:text-white">Customer Satisfaction is our reward</p>
            </div>
            <div className="flex  lg:absolute  justify-center flex-col lg:flex-row inset-0 border border-white lg:gap-20 gap-5 mx-auto items-center py-10 px-2 lg:px-20">
              <div className="bg-black opacity-50 rounded-xl p-8 w-96 shadow-md text-white border border-gray-700">
                <div className="flex ">
                  <div className="w-5 h-5"></div>
                  <h6 className="pb-5 text-3xl font-semibold text-white">Go Digital</h6>
                </div>
                <ul class="list-inside list-disc text-[18px]">
                  <li> Select the business</li>
                  <li>Analyze the existing
                    facilities</li>
                  <li> Choose products to
                    fulfill the requirements</li>
                  <li> Execute installation</li>
                  <li> Training to go digital</li>

                </ul>
              </div>

              <div className="bg-black opacity-50 rounded-xl p-8 w-96 shadow-md text-white border border-gray-700">
                <div className="flex ">
                  <div className="w-5 h-5"></div>
                  <h6 className="pb-5 text-3xl font-semibold text-white">Go Online</h6>
                </div>
                <ul class="list-inside list-disc text-[18px]">
                  <li>Own E-commerce
                    site</li>
                  <li>Mode of E-commerce</li>
                  <li> Domain purchase</li>
                  <li> Type of website</li>
                  <li> List of integrations
                    in to website</li>
                  <li> Hosting</li>
                </ul>
              </div>

              <div className="bg-black opacity-50 rounded-xl p-8 w-96 shadow-md text-white border border-gray-700">
                <div className="flex ">
                  <div className="w-5 h-5"></div>
                  <h6 className="pb-5 text-3xl font-semibold text-white">Digital <br/> marketing</h6>
                </div>
                <ul class="list-inside list-disc text-[18px]">
                  <li>Choose target
                    audience</li>
                  <li>Select the mode to
                    reach them</li>
                  <li> Create marketing
                    funnel</li>
                  <li> Transform leads</li>
                  <li>Enable sales</li>
                </ul>
              </div>

              <div className="bg-black opacity-50 rounded-xl p-8 w-96 shadow-md text-white border border-gray-700">
                <div className="flex ">
                  <div className="w-5 h-5"></div>
                  <h6 className="pb-5 text-3xl font-semibold text-white">Listing in
                    Marketplace</h6>
                </div>
                <ul class="list-inside list-disc text-[18px]">
                  <li>Choose the
                    marketplace</li>
                  <li>Open store in
                    marketplace</li>
                  <li> Create marketing
                    funnel</li>
                  <li>List the products
                    in store</li>
                  <li>Choose payment
                    otp</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* // -Hover Image load start----------------------------------------------------------------------------- */}
      <section className="bg-white text-gray-800 mb-10 " >
        <div className=" container py-20 text-gray-700 mx-auto ">
          <p data-aos="zoom-in-up"
            data-aos-offset="100"
            data-aos-duration="600" className="text-lg text-black text-center lg:text-left font-medium ">Purpose-built solutions for e-commerce and
            logistics businesses</p>
          <div className="border-b-8 border-orange-400 w-1/5 py-2" />
          <div data-aos="zoom-in-up"
            data-aos-offset="100"
            data-aos-duration="600" className="my-8">
            <p className="text-gray-600 text-md font-medium lg:w-5/6">Our solutions have been developed using our SaaS products and have been designed for the growth of e-commerce & logistics businesses. These tailored solutions can help address
              challenges that are unique to your business- including digital transformation, overcoming a growth plateau, or scaling and expanding into new business lines.</p>
          </div>

          <div data-aos="zoom-in-up"
            data-aos-offset="100"
            data-aos-duration="600" className="flex flex-col lg:flex-row ">
            <div className="w-full flex flex-col lg:flex-row justify-center mx-auto lg:w-3/4">
              <div className="flex flex-col  justify-center me-8 lg:me-10 text-md font-semibold">
                <div className="  ms-auto">
                  <button
                    onMouseEnter={() => handleButtonHover(0)}
                    onMouseLeave={() => handleButtonHover(0)}
                    className={`w-80 my-5 align-middle flex px-3 py-3 rounded ${selectedImage === 0 ? 'bg-indigo-950 text-white' : 'bg-indigo-50 text-black'
                      } hover:bg-indigo-950 hover:text-white`}>
                    <svg stroke="currentColor" fill={selectedImage === 0 ? "white" : "black"} strokeWidth="0" viewBox="0 0 24 24" height="1.5em" width="1.2em" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0zm10 5h4v2h-4zm0 0h4v2h-4z"></path><path d="M10 16v-1H3.01L3 19c0 1.11.89 2 2 2h14c1.11 0 2-.89 2-2v-4h-7v1h-4zm10-9h-4.01V5l-2-2h-4l-2 2v2H4c-1.1 0-2 .9-2 2v3c0 1.11.89 2 2 2h6v-2h4v2h6c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2zm-6 0h-4V5h4v2z"></path></svg>
                    <span className=" ">
                      E-Commerce Shop Website
                    </span>
                  </button>
                </div>
                <div className=" ms-auto">
                  <button onMouseEnter={() => handleButtonHover(1)}
                    onMouseLeave={() => handleButtonHover(1)}
                    className={`w-80 my-5 align-middle flex px-3 py-3 rounded ${selectedImage === 1 ? 'bg-indigo-950 text-white' : 'bg-indigo-50 text-black'
                      } hover:bg-indigo-950 hover:text-white`}>
                    {/* <svg width="23" height="26" viewBox="0 0 23 26" fill="white" xmlns="http://www.w3.org/2000/svg">
                      <path id="Vector" d="M0 25.3927V22.8776H22.1744V25.3927H0ZM3.32615 17.6298V14.4859L15.766 0.383557C15.8835 0.249417 16.0121 0.152165 16.1518 0.0918021C16.2915 0.031439 16.4312 0.000838376 16.5709 0C16.7246 0 16.8688 0.0306007 17.0033 0.0918021C17.1386 0.153003 17.2675 0.25277 17.3902 0.391102L18.53 1.69268C18.6527 1.82682 18.7399 1.97018 18.7917 2.12277C18.8434 2.27619 18.8693 2.43967 18.8693 2.61322C18.8693 2.76664 18.8434 2.923 18.7917 3.08229C18.7399 3.24158 18.6527 3.38997 18.53 3.52747L6.09795 17.6298H3.32615ZM16.1651 4.4153L17.7617 2.60693L16.5709 1.25756L14.9766 3.06594L16.1651 4.41656V4.4153Z" fill="black" />
                    </svg> */}
                    <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1.5em" width="1.3em" xmlns="http://www.w3.org/2000/svg"><path d="M12 20h9"></path><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"></path><path d="m15 5 3 3"></path></svg>

                    <span className=" ">
                      Order Fullfillment Integration
                    </span>
                  </button>
                </div>
                <div className="ms-auto">
                  <button
                    onMouseEnter={() => handleButtonHover(2)}
                    onMouseLeave={() => handleButtonHover(2)}
                    className={`w-80 my-5 flex text-center px-3 py-3 rounded group ${selectedImage === 2
                      ? 'bg-indigo-950 text-white'
                      : 'bg-indigo-50 text-black'
                      } hover:bg-indigo-950 hover:text-white hover:fill-white`}>
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 640 512" height="1.5em" width="1.3em" xmlns="http://www.w3.org/2000/svg"><path d="M64 64C28.7 64 0 92.7 0 128V384c0 35.3 28.7 64 64 64H576c35.3 0 64-28.7 64-64V128c0-35.3-28.7-64-64-64H64zm32 64H320c17.7 0 32 14.3 32 32v64c0 17.7-14.3 32-32 32H96c-17.7 0-32-14.3-32-32V160c0-17.7 14.3-32 32-32zM64 368c0-8.8 7.2-16 16-16H336c8.8 0 16 7.2 16 16s-7.2 16-16 16H80c-8.8 0-16-7.2-16-16zm320 0c0-8.8 7.2-16 16-16H560c8.8 0 16 7.2 16 16s-7.2 16-16 16H400c-8.8 0-16-7.2-16-16zM80 288a16 16 0 1 1 0 32 16 16 0 1 1 0-32zm48 16a16 16 0 1 1 32 0 16 16 0 1 1 -32 0zm80-16a16 16 0 1 1 0 32 16 16 0 1 1 0-32zm48 16a16 16 0 1 1 32 0 16 16 0 1 1 -32 0zm80-16a16 16 0 1 1 0 32 16 16 0 1 1 0-32z"></path></svg>
                    <span className="">Digital Marketing</span>
                  </button>
                </div>
                <div className=" ms-auto">
                  <button onMouseEnter={() => handleButtonHover(3)}
                    onMouseLeave={() => handleButtonHover(3)} className={`w-80  flex my-5 px-3 py-3 rounded align-middle ${selectedImage === 3 ? 'bg-indigo-950 text-white' : 'bg-indigo-50 text-black'
                      } hover:bg-indigo-950 hover:text-white`}>

                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1.5em" width="1.3em" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M18.32 4.26A9.949 9.949 0 0013 2.05v2.02c1.46.18 2.79.76 3.9 1.62l1.42-1.43zM19.93 11h2.02c-.2-2.01-1-3.84-2.21-5.32L18.31 7.1a7.941 7.941 0 011.62 3.9zm-1.62 5.9l1.43 1.43a9.981 9.981 0 002.21-5.32h-2.02a7.945 7.945 0 01-1.62 3.89zM13 19.93v2.02c2.01-.2 3.84-1 5.32-2.21l-1.43-1.43c-1.1.86-2.43 1.44-3.89 1.62zm2.59-9.34L13 13.17V7h-2v6.17l-2.59-2.59L7 12l5 5 5-5-1.41-1.41zM11 19.93v2.02c-5.05-.5-9-4.76-9-9.95s3.95-9.45 9-9.95v2.02C7.05 4.56 4 7.92 4 12s3.05 7.44 7 7.93z"></path></svg>
                    <span className="">
                      Complete E-Commerce Enabler
                    </span>
                  </button>

                </div>
              </div>
              <div className="w-full hidden lg:flex justify-center">
                <Image loading="lazy" src={images[selectedImage]} alt={`Image ${selectedImage + 1}`}
                  className="rounded-md object-cover bg-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* // -Hover Image load End----------------------------------------------------------------------------- */}


      {/* Footer Section start----------------------------------------------------------------------- */}
      <section>
        <Footer />
      </section>
      {/* Footer Section End----------------------------------------------------------------------- */}
    </>
  )
}
