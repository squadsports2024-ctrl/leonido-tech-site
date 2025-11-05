'use client'
import { useEffect, useState } from "react";
import EcomEnabelerBanner from "./assets/img/EcomEnabelerBanner.png";
import EcomImg from "./assets/img/EcomImg.png";
import EcomImg2 from "./assets/img/Digital.png";
import EcomImg3 from "./assets/img/EcomComplete.png";
import EcomImg4 from "./assets/img/postman.png";
import EcomImg5 from "./assets/img/orderManagment.png";
import EcomImg6 from "./assets/img/warehouse.png";
import EcomImg7 from "./assets/img/control.png";
import EcomImg8 from "./assets/img/delevery.png";
import EcomImg9 from "./assets/img/operation.png";
import EcomImg10 from "./assets/img/sytemsDigital.png";
import BusinessPro from "./assets/img/business-professionals.png";
import HeroImgThree from "./assets/img/HeroImgThree.png";
import Image from "next/image";

// scroll Img
import DhlImg from './assets/img/scrollImg/Dhl.png';
import FossilImg from './assets/img/scrollImg/Fossil.png';
import HmImg from './assets/img/scrollImg/Hm.png';
import HpImg from './assets/img/scrollImg/Hp.png';
import NestleImg from './assets/img/scrollImg/Nestle.png';
import PanasonicImg from './assets/img/scrollImg/Panasonic.png';
import SkechersImg from './assets/img/scrollImg/Skechers.png';

import Link from "next/link";
import Footer from "./components/footer";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { HeroSvgOne, HeroSvgTwo, ScaleSvg } from "./assets/svg";
import EcomSolutions from "./components/e-com solutions/EcomSolution";

import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import { Pagination,Autoplay } from 'swiper/modules';
import "swiper/css";
import 'swiper/css/pagination';
import Slide from "./components/Slider";



export default function Home() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedImage2, setSelectedImage2] = useState(0);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    })
  }, []);


  const handleButtonHover = (imageIndex) => {
    setSelectedImage(imageIndex);
  };
  const handleButtonHover2 = (imageIndex) => {
    setSelectedImage2(imageIndex);
  };

  const images = [
    EcomImg,
    EcomImg4,
    EcomImg2,
    EcomImg3,
    EcomImg5,
  ];

  const images2 = [
    EcomImg5,
    EcomImg6,
    EcomImg7,
    EcomImg9,
    EcomImg10,
    EcomImg8,
  ];

  // const pagination = {
  //   clickable: true,
  //   renderBullet: function (index, className) {
  //     return '<span className="' + className + '">' + (index + 1) + "</span>";
  //   },
  // };

  return (
    <>

      {/* // -hero start----------------------------------------------------------------------------- */}
      <section className="bg-white mx-auto text-gray-800 pt-20 lg:pt-10 ">
        <Swiper
          slidesPerView={1}
          spaceBetween={30}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          loop={true}
          pagination={true}
          modules={[Pagination,Autoplay]}
          className="mySwiper">
          <SwiperSlide >
            <div className=" text-black  mb-10">
              <div className="text-black mx-auto relative">
                <div className="flex relative ">
                  <Image
                    loading="lazy"
                    alt={`EcomEnabelerBanner`}
                    src={EcomEnabelerBanner}
                    className="object-cover w-full h-full "
                  />
                  <div className="absolute inset-0 bg-indigo-950 opacity-60"></div>
                  <div className="text-white absolute inset-0 flex items-center justify-center flex-col ">
                    <h1 className="text-4xl font-bold">E Commerce Enabler</h1>
                    <p className="text-xl font-normal text-center lg:w-1/4 py-5">End to End Solution</p>
                    <div data-aos="zoom-in-up"
                      data-aos-offset="100"
                      data-aos-duration="600" className="flex justify-center lg:justify-start lg:left ">
                      <Link href={"/ecom"} className="bg-orange-600 px-5 py-3 rounded  hover:bg-opacity-80 hover:text-white">
                        Explore Us
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="  text-black ">
              <div className="flex">
                <div className="w-full flex flex-col my-auto lg:w-1/2 lg:px-32 ">
                  <div className="relative ">
                    <div className="border bg-white w-2/5 h-32 shadow-md p-5 rounded-md border-gray-300 text-start">
                      <h1 className="text-md">Product Sourcing</h1>
                      <p className="text-sm ">E Commerce Product Sourcing
                        for Online Sellers</p>
                    </div>
                    <div className="border bg-white relative z-10 bottom-12 left-36 w-2/5 h-32 shadow-md p-5 rounded-md border-gray-300 text-start">
                      <ScaleSvg className="p-0 relative bottom-14 left-14" style={{ fontSize: 150 }} />
                      <p className="text-sm relative bottom-24 left-28">Scale</p>
                    </div>
                    <div className="border bg-white relative z-20 bottom-20 left-72 w-2/5 h-32 shadow-md p-5 rounded-md border-gray-300 text-start">
                      <h1 className="text-md">POS Inventory</h1>
                      <p className="text-sm ">Mastering order PickList for
                        E-Commerce Fullfilment</p>
                    </div>
                  </div>
                  <div data-aos="zoom-in-up"
                    data-aos-offset="100"
                    data-aos-duration="600" className="flex justify-center lg:justify-center lg:left ">
                    <Link href={"/product-sourcing"} className="bg-indigo-50 px-5 py-3 rounded hover:bg-indigo-950 hover:text-white">
                      Explore Us
                    </Link>
                  </div>
                </div>
                <div className="w-1/2 hidden  lg:flex rounded-e-2xl rounded-md  rounded-tl-[20rem] bg-gray-200  lg:px-20  justify-end">
                  <HeroSvgTwo style={{ fontSize: 650 }} />
                </div>

              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className=" text-black ">
              <div className="flex py-12  lg:py-28">
                <div className="w-full flex flex-col lg:8 justify-center lg:w-1/2 lg:px-32 ">
                  <h2 data-aos="zoom-in-up"
                    data-aos-offset="100"
                    data-aos-duration="600" className="text-3xl text-center lg:text-left lg:text-5xl font-normal">
                    Vending Machine
                  </h2>
                  <p data-aos="zoom-in-up"
                    data-aos-offset="100"
                    data-aos-duration="600" className="my-5 text-center lg:text-left text-lg text-gray-500">
                    An automated machine which is intended to
                    provide <br /> the users with a diverse range of
                    products
                  </p>
                  <div data-aos="zoom-in-up"
                    data-aos-offset="100"
                    data-aos-duration="600" className="flex justify-center lg:justify-start lg:left ">
                    <Link href={"/vending-machine"} className="bg-indigo-50 px-5 py-3 rounded hover:bg-indigo-950 hover:text-white">
                      Explore Us
                    </Link>
                  </div>

                </div>
                <div className="w-1/2 hidden lg:flex justify-end rounded-e-2xl rounded-md  rounded-tl-[20rem] bg-gray-200  lg:px-20 ">
                  <Image loading="lazy" src={HeroImgThree} alt="Hero Section Image " />
                </div>

              </div>
            </div>
          </SwiperSlide>
        </Swiper>

        <div className="container relative py-5 mx-auto flex flex-col lg:flex-row justify-center rounded-md">
          <div data-aos="zoom-in-up"
            data-aos-offset="100"
            data-aos-duration="600" className="w-full lg:1/3 flex border justify-center flex-col bg-indigo-950 p-5 border-black text-white">
            <svg width="40" height="45" viewBox="0 0 40 45" fill="white" xmlns="http://www.w3.org/2000/svg">
              <g id="Automated icon">
                <path id="Vector" d="M34.8068 33.75C34.8218 34.4991 34.7043 35.244 34.4613 35.941C34.2183 36.6381 33.8546 37.2731 33.3916 37.809C32.9287 38.3448 32.3758 38.7706 31.7653 39.0614C31.1549 39.3521 30.4993 39.502 29.8369 39.5022C29.1746 39.5024 28.5189 39.3529 27.9083 39.0625C27.2978 38.772 26.7446 38.3465 26.2814 37.811C25.8182 37.2754 25.4543 36.6405 25.211 35.9437C24.9677 35.2468 24.8499 34.5019 24.8645 33.7529C24.8932 32.2831 25.4294 30.8846 26.3583 29.8565C27.2872 28.8284 28.5349 28.2526 29.8344 28.2522C31.1339 28.2518 32.3819 28.827 33.3113 29.8545C34.2406 30.8821 34.7774 32.2803 34.8068 33.75Z" fill="white" />
                <path id="Vector_2" d="M29.0885 45C27.0995 45 25.1106 44.4375 23.3702 43.0312L7.95583 33.75C6.71273 32.625 5.71825 32.0625 4.72377 30.9375C1.74034 27.5625 0 22.7812 0 18C0 13.2188 1.74034 8.71875 4.72377 5.34375C7.70721 1.96875 11.6851 0 15.9117 0C20.1382 0 24.1161 1.96875 27.3482 5.34375C28.3426 6.46875 28.8399 7.3125 29.8343 8.71875L38.536 26.7188C41.0222 31.5 40.2764 37.4062 36.7957 41.3438C34.5581 43.875 32.0719 45 29.0885 45ZM15.9117 2.8125C12.431 2.8125 8.9503 4.5 6.46411 7.3125C3.97791 10.125 2.4862 14.0625 2.4862 18C2.4862 22.2188 3.97791 25.875 6.46411 28.6875C7.20997 29.5312 7.95583 30.0938 9.19892 30.9375L24.862 40.5C26.3537 41.625 27.8454 41.9062 29.3371 41.9062C31.5747 41.9062 33.5636 41.0625 35.0554 39.0938C37.7902 36 38.2874 31.5 36.2985 27.8437L27.5968 9.84375C26.8509 8.71875 26.3537 7.875 25.6078 7.03125C22.873 4.5 19.6409 2.8125 15.9117 2.8125Z" fill="white" />
                <path id="Vector_3" d="M27.3479 19.6875V16.875L23.8673 15.4687C23.6186 14.9062 23.6186 14.625 23.37 14.0625L24.8617 10.4062L23.1214 8.43749L19.8893 10.125C19.3921 9.84374 19.1435 9.84374 18.6462 9.56249L17.4031 5.62499H14.917L13.6739 9.56249C13.1766 9.84374 12.928 9.84374 12.4308 10.125L9.1987 8.43749L7.45836 10.4062L8.95008 14.0625C8.70146 14.625 8.70146 14.9062 8.45284 15.4687L4.97217 16.875V19.6875L8.45284 21.0937C8.70146 21.6562 8.70146 21.9375 8.95008 22.5L7.45836 26.1562L9.1987 28.125L12.4308 26.4375C12.928 26.7187 13.1766 27 13.6739 27L14.917 30.9375H17.4031L18.6462 27C19.1435 26.7187 19.3921 26.7187 19.8893 26.4375L23.1214 28.125L24.8617 26.1562L23.37 22.5C23.6186 21.9375 23.8673 21.6562 23.8673 21.0937L27.3479 19.6875ZM16.16 22.5C14.1711 22.5 12.4308 20.5312 12.4308 18.2812C12.4308 16.0312 14.1711 14.0625 16.16 14.0625C18.149 14.0625 19.8893 16.0312 19.8893 18.2812C19.8893 20.5312 18.149 22.5 16.16 22.5Z" fill="white" />
              </g>
            </svg>

            <p className="pt-2 text-gray-200">Fully Automated and Contactless
              Solutions</p>
          </div>
          <div className="w-1/6  justify-center hidden lg:flex">
            <span className="w-[10px] bg-yellow-400 rounded-md"></span>
          </div>
          <div data-aos="zoom-in-up"
            data-aos-offset="100"
            data-aos-duration="600" className="w-full lg:1/3 flex border justify-center flex-col bg-indigo-50 p-5 border-white text-black">
            <svg width="30" height="30" viewBox="0 0 29 34" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path id="Vector" d="M8.08844 6.43031L23.4091 24.2587C23.8154 24.7316 24.3425 25.0252 24.8743 25.075C25.4061 25.1248 25.8992 24.9267 26.245 24.5243C26.5908 24.1219 26.761 23.5482 26.7182 22.9293C26.6754 22.3104 26.423 21.6971 26.0167 21.2243L19.8884 14.0929L24.5691 8.64606L24.7364 11.2683C24.7566 11.5762 24.8291 11.8863 24.9496 12.1806C25.0701 12.4749 25.2363 12.7475 25.4385 12.9829C25.6408 13.2183 25.8751 13.4116 26.128 13.5518C26.3809 13.6921 26.6473 13.7764 26.9119 13.7999C27.1768 13.826 27.4349 13.7908 27.6716 13.6964C27.9083 13.6021 28.1187 13.4503 28.2908 13.25C28.463 13.0498 28.5933 12.8048 28.6744 12.5294C28.7555 12.254 28.7858 11.9536 28.7634 11.6455L28.1927 3.39529C28.1657 3.08761 28.087 2.77939 27.9609 2.48834C27.7184 1.90253 27.3 1.41568 26.7966 1.13338C26.5465 0.986741 26.2816 0.895081 26.0172 0.863656L18.9275 0.199621C18.3935 0.149605 17.8984 0.348494 17.5512 0.752534C17.204 1.15657 17.0331 1.73267 17.0761 2.35408C17.1191 2.9755 17.3724 3.59133 17.7804 4.0661C18.1884 4.54088 18.7176 4.8357 19.2516 4.88572L21.505 5.08038L16.8243 10.5272L10.6961 3.39586C10.2897 2.92302 9.76268 2.6294 9.23085 2.57959C8.69902 2.52978 8.20598 2.72785 7.86018 3.13025C7.51439 3.53264 7.34418 4.10639 7.38698 4.72527C7.42979 5.34415 7.68211 5.95747 8.08844 6.43031ZM20.8015 27.2932L5.48081 9.46477C5.07448 8.99193 4.54743 8.69831 4.0156 8.64849C3.48377 8.59868 2.99073 8.79676 2.64494 9.19915C2.29914 9.60155 2.12893 10.1753 2.17173 10.7942C2.21454 11.4131 2.46686 12.0264 2.87319 12.4992L9.00145 19.6306L4.32076 25.0774L4.15348 22.4552C4.1322 22.1475 4.05905 21.8379 3.9382 21.5442C3.81735 21.2504 3.65117 20.9783 3.44915 20.7432C3.24714 20.5081 3.01324 20.3147 2.76081 20.1741C2.50838 20.0335 2.24236 19.9483 1.97795 19.9236C1.71353 19.8988 1.4559 19.9349 1.21976 20.0298C0.983618 20.1246 0.773594 20.2764 0.601674 20.4765C0.429755 20.6765 0.299307 20.9209 0.217783 21.1957C0.136258 21.4705 0.105253 21.7703 0.126536 22.078L0.697167 30.3282C0.724171 30.6359 0.802938 30.9441 0.928946 31.2351C1.04336 31.5288 1.20602 31.801 1.40652 32.0344C1.60703 32.2677 1.84095 32.457 2.09332 32.5901C2.34343 32.7367 2.60829 32.8284 2.8727 32.8598L9.96239 33.5239C10.4964 33.5739 10.9915 33.375 11.3387 32.971C11.6859 32.5669 11.8568 31.9908 11.8138 31.3694C11.7708 30.748 11.5175 30.1322 11.1095 29.6574C10.7015 29.1826 10.1723 28.8878 9.63827 28.8378L7.38489 28.6431L12.0656 23.1963L18.1938 30.3276C18.6002 30.8005 19.1272 31.0941 19.659 31.1439C20.1909 31.1937 20.6839 30.9956 21.0297 30.5932C21.3755 30.1908 21.5457 29.6171 21.5029 28.9982C21.4601 28.3793 21.2078 27.766 20.8015 27.2932Z" fill="#262028" />
            </svg>

            <p className="pt-2 ">Bespoke, Flexible and
              <br /> Scalable</p>
          </div>
          <div className="w-1/6  justify-center hidden lg:flex">
            <span className="w-[10px] bg-yellow-400 rounded-md"></span>
          </div>
          <div data-aos="zoom-in-up"
            data-aos-offset="100"
            data-aos-duration="600" className="w-full lg:1/3 flex border justify-center flex-col bg-indigo-950 p-5 border-black text-white">
            <svg width="30" height="30" viewBox="0 0 40 40" fill="white" xmlns="http://www.w3.org/2000/svg">
              <path id="Vector" d="M21.1571 8.88373H18.8501C18.6391 8.88373 18.4664 9.05117 18.4664 9.25582V22.0605C18.4664 22.1814 18.524 22.293 18.6247 22.3628L26.5528 27.9767C26.7255 28.0977 26.9653 28.0651 27.09 27.8977L28.4617 26.0837C28.5912 25.9116 28.5528 25.6791 28.3802 25.5628L21.5408 20.7674V9.25582C21.5408 9.05117 21.3681 8.88373 21.1571 8.88373ZM31.6992 12.3814L39.2196 14.1628C39.4594 14.2186 39.6944 14.0419 39.6944 13.8047L39.7328 6.29303C39.7328 5.9814 39.3635 5.80466 39.1141 6L31.5553 11.7256C31.4981 11.7684 31.4546 11.8261 31.4298 11.8918C31.4049 11.9576 31.3997 12.0288 31.4147 12.0973C31.4298 12.1658 31.4644 12.2288 31.5148 12.2791C31.5651 12.3293 31.629 12.3648 31.6992 12.3814ZM39.7424 26.386L37.0229 25.4791C36.9281 25.4476 36.8244 25.4533 36.7338 25.495C36.6433 25.5367 36.5732 25.6111 36.5385 25.7023C36.4474 25.9395 36.3515 26.1721 36.2507 26.4047C35.397 28.3628 34.174 30.1256 32.6104 31.6372C31.0642 33.1413 29.2318 34.3402 27.2147 35.1674C25.1251 36.0242 22.879 36.4639 20.6103 36.4605C18.3178 36.4605 16.0971 36.0279 14.006 35.1674C11.9889 34.3402 10.1564 33.1413 8.61024 31.6372C7.05148 30.1256 5.82845 28.3628 4.96993 26.4047C4.09135 24.3771 3.64121 22.1993 3.64618 20C3.64618 17.7767 4.09222 15.6186 4.97952 13.5907C5.83324 11.6326 7.05628 9.86977 8.61984 8.35814C10.166 6.85405 11.9985 5.65515 14.0156 4.82791C16.0971 3.96745 18.3225 3.53489 20.6151 3.53489C22.9077 3.53489 25.1284 3.96745 27.2195 4.82791C29.2366 5.65515 31.069 6.85405 32.6152 8.35814C33.1044 8.83721 33.5649 9.33489 33.9869 9.86047L36.8551 7.68373C33.0805 3.00466 27.2051 -0.00464578 20.6055 5.38391e-06C9.11384 0.00465655 -0.114044 9.05582 0.00106529 20.2047C0.116174 31.1581 9.3009 40 20.6151 40C29.5121 40 37.0901 34.5302 39.9774 26.8698C40.0493 26.6744 39.9438 26.4558 39.7424 26.386Z" fill="white" />
            </svg>

            <p className="pt-2 text-gray-200">24×7 Availability: Relevance
              with Convenience</p>
          </div>
          <div className="w-1/6  justify-center hidden lg:flex">
            <span className="w-[10px] bg-yellow-400 rounded-md"></span>
          </div>
          <div data-aos="zoom-in-up"
            data-aos-offset="100"
            data-aos-duration="600" className="w-full lg:1/3 flex border justify-center flex-col bg-indigo-50 p-5 border-white text-black">
            <svg width="30" height="30" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path id="Vector" d="M7 10C6.20435 10 5.44129 9.68393 4.87868 9.12132C4.31607 8.55871 4 7.79565 4 7C4 6.20435 4.31607 5.44129 4.87868 4.87868C5.44129 4.31607 6.20435 4 7 4C7.79565 4 8.55871 4.31607 9.12132 4.87868C9.68393 5.44129 10 6.20435 10 7C10 7.79565 9.68393 8.55871 9.12132 9.12132C8.55871 9.68393 7.79565 10 7 10ZM38.82 19.16L20.82 1.16C20.1 0.44 19.1 0 18 0H4C1.78 0 0 1.78 0 4V18C0 19.1 0.44 20.1 1.18 20.82L19.16 38.82C19.9 39.54 20.9 40 22 40C23.1 40 24.1 39.54 24.82 38.82L38.82 24.82C39.56 24.1 40 23.1 40 22C40 20.88 39.54 19.88 38.82 19.16Z" fill="#262028" />
            </svg>

            <p className="pt-2 ">Branded, curated, and nutritious
              range of meals, snacks
              and beverages</p>
          </div>
        </div>

      </section>
      {/* // -hero End----------------------------------------------------------------------------- */}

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
                    <span className=" group-hover:hidden   mx-auto transition-all">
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

                    <span className=" group-hover:hidden   mx-auto transition-all">
                      Order Fullfillment Integration
                    </span>
                  </button>
                </div>
                <div className="ms-auto">
                  <button
                    onMouseEnter={() => handleButtonHover(2)}
                    onMouseLeave={() => handleButtonHover(2)} className={`w-80  flex my-5 px-3 py-3 rounded align-middle ${selectedImage === 2 ? 'bg-indigo-950 text-white' : 'bg-indigo-50 text-black'
                      } hover:bg-indigo-950 hover:text-white`}>
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 640 512" height="1.5em" width="1.3em" xmlns="http://www.w3.org/2000/svg"><path d="M64 64C28.7 64 0 92.7 0 128V384c0 35.3 28.7 64 64 64H576c35.3 0 64-28.7 64-64V128c0-35.3-28.7-64-64-64H64zm32 64H320c17.7 0 32 14.3 32 32v64c0 17.7-14.3 32-32 32H96c-17.7 0-32-14.3-32-32V160c0-17.7 14.3-32 32-32zM64 368c0-8.8 7.2-16 16-16H336c8.8 0 16 7.2 16 16s-7.2 16-16 16H80c-8.8 0-16-7.2-16-16zm320 0c0-8.8 7.2-16 16-16H560c8.8 0 16 7.2 16 16s-7.2 16-16 16H400c-8.8 0-16-7.2-16-16zM80 288a16 16 0 1 1 0 32 16 16 0 1 1 0-32zm48 16a16 16 0 1 1 32 0 16 16 0 1 1 -32 0zm80-16a16 16 0 1 1 0 32 16 16 0 1 1 0-32zm48 16a16 16 0 1 1 32 0 16 16 0 1 1 -32 0zm80-16a16 16 0 1 1 0 32 16 16 0 1 1 0-32z"></path></svg>
                    <span
                      class="group-hover:hidden ps-2 transition-all"
                    >Digital Marketing</span>
                  </button>
                </div>
                <div className=" ms-auto">
                  <button onMouseEnter={() => handleButtonHover(3)}
                    onMouseLeave={() => handleButtonHover(3)} className={`w-80  flex my-5 px-3 py-3 rounded align-middle ${selectedImage === 3 ? 'bg-indigo-950 text-white' : 'bg-indigo-50 text-black'
                      } hover:bg-indigo-950 hover:text-white`}>

                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1.5em" width="1.3em" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M18.32 4.26A9.949 9.949 0 0013 2.05v2.02c1.46.18 2.79.76 3.9 1.62l1.42-1.43zM19.93 11h2.02c-.2-2.01-1-3.84-2.21-5.32L18.31 7.1a7.941 7.941 0 011.62 3.9zm-1.62 5.9l1.43 1.43a9.981 9.981 0 002.21-5.32h-2.02a7.945 7.945 0 01-1.62 3.89zM13 19.93v2.02c2.01-.2 3.84-1 5.32-2.21l-1.43-1.43c-1.1.86-2.43 1.44-3.89 1.62zm2.59-9.34L13 13.17V7h-2v6.17l-2.59-2.59L7 12l5 5 5-5-1.41-1.41zM11 19.93v2.02c-5.05-.5-9-4.76-9-9.95s3.95-9.45 9-9.95v2.02C7.05 4.56 4 7.92 4 12s3.05 7.44 7 7.93z"></path></svg>
                    <span
                      class="group-hover:hidden text-end  mx-auto transition-all"
                    >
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

      {/*---------------------------------------------------------------- Order Management Section start */}
      <section className="bg-gray-200 text-gray-800 mb-10 py-5 lg:py-14 px-5">
        <div className="container py-5 mx-auto flex " >
          <div className="w-full lg:w-1/2  ">
            <div data-aos="zoom-in-up"
              data-aos-offset="100"
              data-aos-duration="600" className="w-full lg:1/2  ">
              <p className="text-lg text-black font-normal">Explore the 6 Pillars Supporting
                Our Innovative Solutions </p>
              <div className="border-b-8 border-orange-400 w-1/3 py-2" />
            </div>
            <div data-aos="zoom-in-up"
              data-aos-offset="100"
              data-aos-duration="600" className="py-5 my-5 grid lg:w-3/4 grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-4" >
              <Link href={"/order-management"} className={`lg:w-36 flex flex-col justify-center p-5 border border-gray-400 rounded cursor-pointer ${selectedImage2 === 0
                ? 'bg-indigo-950 text-white'
                : 'bg-indigo-50 text-black'
                }`} onMouseEnter={() => handleButtonHover2(0)}
                onMouseLeave={() => handleButtonHover2(0)}>
                <div>
                  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 576 512" height="3em" width="3em" xmlns="http://www.w3.org/2000/svg"><path d="M504.717 320H211.572l6.545 32h268.418c15.401 0 26.816 14.301 23.403 29.319l-5.517 24.276C523.112 414.668 536 433.828 536 456c0 31.202-25.519 56.444-56.824 55.994-29.823-.429-54.35-24.631-55.155-54.447-.44-16.287 6.085-31.049 16.803-41.548H231.176C241.553 426.165 248 440.326 248 456c0 31.813-26.528 57.431-58.67 55.938-28.54-1.325-51.751-24.385-53.251-52.917-1.158-22.034 10.436-41.455 28.051-51.586L93.883 64H24C10.745 64 0 53.255 0 40V24C0 10.745 10.745 0 24 0h102.529c11.401 0 21.228 8.021 23.513 19.19L159.208 64H551.99c15.401 0 26.816 14.301 23.403 29.319l-47.273 208C525.637 312.246 515.923 320 504.717 320zM403.029 192H360v-60c0-6.627-5.373-12-12-12h-24c-6.627 0-12 5.373-12 12v60h-43.029c-10.691 0-16.045 12.926-8.485 20.485l67.029 67.029c4.686 4.686 12.284 4.686 16.971 0l67.029-67.029c7.559-7.559 2.205-20.485-8.486-20.485z"></path></svg>

                </div>
                <p>Order Management</p>
              </Link>
              <Link href={"/warehouse-management"} className={`lg:w-36 p-5 border border-gray-400 rounded cursor-pointer ${selectedImage2 === 1
                ? 'bg-indigo-950 text-white'
                : 'bg-indigo-50 text-black'
                }`} onMouseEnter={() => handleButtonHover2(1)}
                onMouseLeave={() => handleButtonHover2(1)}>
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="3em" width="3em" xmlns="http://www.w3.org/2000/svg"><path stroke="none" d="M0 0h24v24H0z" fill="none"></path><path d="M3 21v-13l9 -4l9 4v13"></path><path d="M13 13h4v8h-10v-6h6"></path><path d="M13 21v-9a1 1 0 0 0 -1 -1h-2a1 1 0 0 0 -1 1v3"></path></svg>
                <p>Warehouse Management</p>
              </Link>
              <Link href={"/control-tower"} className={`lg:w-36 p-5 border border-gray-400 rounded cursor-pointer ${selectedImage2 === 2
                ? 'bg-indigo-950 text-white'
                : 'bg-indigo-50 text-black'
                }`} onMouseEnter={() => handleButtonHover2(2)}
                onMouseLeave={() => handleButtonHover2(2)} >
                <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="3em" width="3em" xmlns="http://www.w3.org/2000/svg"><path d="M352 21v18h39v16h18V39h39V21h-96zm35 52l-40 30h106l-40-30h-26zM69.48 120.5l-8.96 15.6 110.98 63.7 35.6 20.4 33.6-58.7-77 13.1-94.22-54.1zM329 121v30h30v-30h-30zm48 0v30h46v-30h-46zm64 0v30h30v-30h-30zm-103 48l34.5 46h55l34.5-46H338zm39 64v30h46v-30h-46zm0 48v206h46V281h-46zM68.52 329L34.3 375H359v-46H68.52zM25 393v94h30v-64h66v64h238v-94H25zm416 .5V487h46v-65.9l-46-27.6zM160 439h48v18h-48v-18zm96 0h48v18h-48v-18zm-183 2v46h30v-46H73z"></path></svg>
                <p>Control Tower</p>
              </Link>
              <Link href={"/operation-experience"} className={`lg:w-36 p-5 border border-gray-400 rounded cursor-pointer ${selectedImage2 === 3
                ? 'bg-indigo-950 text-white'
                : 'bg-indigo-50 text-black'
                }`} onMouseEnter={() => handleButtonHover2(3)}
                onMouseLeave={() => handleButtonHover2(3)}>
                <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="3em" width="3em" xmlns="http://www.w3.org/2000/svg"><path d="M256.977 22.395c-16.8 0-32.49 7.65-45.864 20.177-13.372 12.53-24.82 29.98-34.363 51.117-2 4.428-3.91 9.03-5.736 13.777-5.035-.793-9.986-1.442-14.83-1.926-5.77-.575-11.4-.932-16.87-1.06-16.42-.39-31.427 1.275-44.58 5.262-17.536 5.317-32.006 15.083-40.406 29.63-8.4 14.55-9.62 31.964-5.457 49.81 4.165 17.845 13.552 36.484 27.087 55.318 2.84 3.95 5.874 7.912 9.076 11.873-3.198 3.957-6.228 7.913-9.064 11.86-13.536 18.833-22.923 37.472-27.087 55.318-4.164 17.846-2.943 35.26 5.457 49.807 8.4 14.55 22.87 24.315 40.406 29.63 17.537 5.318 38.373 6.507 61.45 4.202 4.838-.484 9.78-1.13 14.808-1.922 1.83 4.755 3.743 9.366 5.746 13.802 9.543 21.14 20.99 38.587 34.363 51.116 13.373 12.528 29.065 20.18 45.864 20.18 16.798 0 32.49-7.652 45.863-20.18 13.372-12.53 24.82-29.977 34.363-51.116 2.003-4.436 3.916-9.045 5.746-13.8 5.022.79 9.96 1.437 14.794 1.92 23.078 2.304 43.915 1.115 61.45-4.202 17.538-5.316 32.008-15.082 40.408-29.63 8.4-14.55 9.62-31.962 5.457-49.807-4.165-17.845-13.553-36.484-27.087-55.318-2.837-3.946-5.867-7.902-9.065-11.86 3.202-3.96 6.237-7.92 9.076-11.872 13.535-18.834 22.922-37.473 27.086-55.318 4.164-17.846 2.943-35.26-5.457-49.81-8.4-14.547-22.87-24.313-40.406-29.63-13.152-3.987-28.16-5.652-44.578-5.263-5.474.128-11.105.485-16.874 1.06-4.84.484-9.787 1.133-14.817 1.925-1.828-4.746-3.738-9.347-5.737-13.776-9.543-21.14-20.99-38.59-34.363-51.118-13.373-12.528-29.065-20.177-45.863-20.177zm0 18.687c11.205 0 22.192 4.923 33.086 15.13 10.893 10.205 21.297 25.653 30.107 45.167 1.404 3.11 2.765 6.334 4.086 9.643-21.417 4.762-44.1 12.068-67.285 21.83-23.18-9.76-45.86-17.064-67.273-21.826 1.322-3.31 2.68-6.536 4.086-9.648 8.81-19.515 19.214-34.963 30.108-45.17 10.894-10.205 21.88-15.128 33.087-15.128zm-123.59 82.057c1.804-.018 3.637-.006 5.498.036 4.96.11 10.117.43 15.443.963 3.406.34 6.887.775 10.424 1.288-6.586 20.927-11.6 44.222-14.742 69.18-20.048 15.2-37.718 31.194-52.55 47.363-2.212-2.805-4.33-5.6-6.327-8.378-12.495-17.386-20.67-34.12-24.063-48.658-3.392-14.538-2.16-26.513 3.442-36.217 5.602-9.704 15.36-16.757 29.644-21.088 9.375-2.843 20.6-4.375 33.23-4.49zm247.168 0c12.63.115 23.855 1.647 33.23 4.49 14.286 4.33 24.04 11.383 29.643 21.087 5.602 9.704 6.835 21.68 3.443 36.217-3.39 14.537-11.57 31.272-24.063 48.658-1.997 2.778-4.113 5.573-6.325 8.38-14.83-16.167-32.495-32.157-52.537-47.355-3.14-24.962-8.16-48.26-14.746-69.19 3.533-.513 7.01-.95 10.413-1.288 5.326-.533 10.483-.853 15.444-.964 1.86-.042 3.693-.054 5.498-.037zm-49.92 5.64c4.97 15.438 9.085 32.472 12.156 50.7-9.716-6.567-19.876-12.932-30.446-19.035-10.565-6.1-21.15-11.713-31.69-16.843 17.32-6.455 34.127-11.407 49.98-14.82zm-147.317.003c15.85 3.414 32.655 8.366 49.97 14.82-10.54 5.13-21.125 10.743-31.69 16.842-10.566 6.1-20.72 12.462-30.434 19.024 3.07-18.223 7.184-35.253 12.154-50.687zm73.653 24.46c15.207 6.708 30.643 14.504 46.03 23.388 15.393 8.888 29.87 18.36 43.285 28.18 1.796 16.527 2.762 33.798 2.762 51.57 0 17.762-.963 35.026-2.758 51.546-13.415 9.818-27.89 19.288-43.278 28.174-15.39 8.885-30.83 16.684-46.04 23.392-15.212-6.708-30.652-14.507-46.042-23.392-15.385-8.883-29.854-18.35-43.264-28.164-1.795-16.523-2.76-33.79-2.76-51.557 0-17.775.965-35.048 2.762-51.577 13.413-9.817 27.885-19.288 43.273-28.172 15.388-8.883 30.824-16.68 46.03-23.386zm1.264 28.116l-53.502 33.017 53.502 33.02 53.502-33.02-53.502-33.018zm-110.76 39.134c-.827 11.698-1.257 23.68-1.257 35.885 0 12.198.43 24.172 1.258 35.864-14.25-11.77-26.943-23.85-37.827-35.873 10.884-12.022 23.577-24.104 37.827-35.876zm219.005.01c14.243 11.77 26.933 23.847 37.813 35.867-10.88 12.02-23.57 24.097-37.813 35.864.826-11.688 1.256-23.66 1.256-35.855 0-12.204-.43-24.18-1.257-35.876zm-173.8 8.394v65.198l56.19 34.677v-65.195l-56.19-34.68zm131.058.034l-56.177 34.67v65.164l56.178-34.67v-65.164zm-226.28 41.84c14.834 16.17 32.502 32.16 52.548 47.36 3.14 24.955 8.156 48.248 14.74 69.175-3.53.51-7.006.947-10.406 1.287-21.304 2.127-39.887.84-54.172-3.49-14.286-4.33-24.04-11.386-29.643-21.09-5.602-9.705-6.835-21.68-3.443-36.217 3.392-14.537 11.568-31.272 24.063-48.658 1.993-2.775 4.107-5.566 6.314-8.367zm319.024.003c2.207 2.8 4.32 5.59 6.313 8.364 12.494 17.385 20.67 34.12 24.062 48.657 3.392 14.537 2.162 26.512-3.44 36.217-5.604 9.704-15.36 16.76-29.646 21.09-14.284 4.33-32.864 5.617-54.168 3.49-3.397-.34-6.868-.775-10.395-1.285 6.585-20.932 11.6-44.23 14.74-69.19 20.04-15.196 37.706-31.182 52.535-47.345zm-73.687 62.483c-3.07 18.226-7.184 35.26-12.154 50.697-15.854-3.413-32.663-8.368-49.984-14.822 10.542-5.132 21.13-10.746 31.7-16.848 10.567-6.1 20.724-12.464 30.44-19.027zm-171.635.01c9.71 6.56 19.862 12.92 30.424 19.017 10.57 6.102 21.16 11.716 31.7 16.848-17.316 6.453-34.12 11.407-49.973 14.82-4.97-15.434-9.08-32.464-12.15-50.685zm86.37.85l.68.42.677-.42h-1.356zm-.56 45.767c23.19 9.76 45.874 17.065 67.294 21.826-1.324 3.32-2.686 6.55-4.094 9.67-8.81 19.513-19.214 34.96-30.108 45.167-10.893 10.206-21.88 15.13-33.085 15.13-11.206 0-22.193-4.924-33.086-15.13-10.893-10.206-21.297-25.654-30.107-45.168-1.408-3.12-2.77-6.352-4.095-9.67 21.416-4.762 44.098-12.066 67.283-21.825z"></path></svg>
                <p>Operation Centre</p>
              </Link>
              <Link href={"/digital-shelf"} className={`lg:w-36 p-5 border border-gray-400 rounded cursor-pointer ${selectedImage2 === 4
                ? 'bg-indigo-950 text-white'
                : 'bg-indigo-50 text-black'
                }`} onMouseEnter={() => handleButtonHover2(4)}
                onMouseLeave={() => handleButtonHover2(4)}>
                <svg stroke="currentColor" fill="currentColor" strokeWidth="0" t="1569683753031" viewBox="0 0 1024 1024" version="1.1" height="3em" width="3em" xmlns="http://www.w3.org/2000/svg"><defs></defs><path d="M312.1 591.5c3.1 3.1 8.2 3.1 11.3 0l101.8-101.8 86.1 86.2c3.1 3.1 8.2 3.1 11.3 0l226.3-226.5c3.1-3.1 3.1-8.2 0-11.3l-36.8-36.8c-3.1-3.1-8.2-3.1-11.3 0L517 485.3l-86.1-86.2c-3.1-3.1-8.2-3.1-11.3 0L275.3 543.4c-3.1 3.1-3.1 8.2 0 11.3l36.8 36.8z"></path><path d="M904 160H548V96c0-4.4-3.6-8-8-8h-56c-4.4 0-8 3.6-8 8v64H120c-17.7 0-32 14.3-32 32v520c0 17.7 14.3 32 32 32h356.4v32L311.6 884.1c-3.7 2.4-4.7 7.3-2.3 11l30.3 47.2v0.1c2.4 3.7 7.4 4.7 11.1 2.3L512 838.9l161.3 105.8c3.7 2.4 8.7 1.4 11.1-2.3v-0.1l30.3-47.2c2.4-3.7 1.3-8.6-2.3-11L548 776.3V744h356c17.7 0 32-14.3 32-32V192c0-17.7-14.3-32-32-32z m-40 512H160V232h704v440z"></path></svg>
                <p>Digital <br /> Shelf</p>
              </Link>
              <Link href={"/parcel-tracking"} className={`lg:w-36 p-5 border border-gray-400 rounded cursor-pointer ${selectedImage2 === 5
                ? 'bg-indigo-950 text-white'
                : 'bg-indigo-50 text-black'
                }`} onMouseEnter={() => handleButtonHover2(5)}
                onMouseLeave={() => handleButtonHover2(5)}>
                <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="3em" width="3em" xmlns="http://www.w3.org/2000/svg"><path d="M61.39 25.39C93.9 58.33 115.8 96.55 133.3 134.5c4.9-12 7.3-22.2 18.9-32.3 47 26.5 60.3 43.3 64.4 80.4h66.8c1.8-36 7.6-56.3 36.5-82.81 15.9 12.41 20 26.91 28.1 40.71 8.5-38.9 37.3-81.28 76.7-101.89-52.5-11.56-108.5-.43-153.3 17.54 9.3 6.39 22.7 11.23 26.9 19.5-19 9.79-39.5 42.35-51.2 69.35-14.1-25.1-43.5-53.44-72-67.64 11.5-11.58 23-15.79 34.5-22.89C176.6 36.1 117.5 27 61.39 25.39zm8.85 175.21l-41.25 110H137.8l41.2-110zm134.76 0l41.2 110H483l-41.2-110zm-22 40.6l-32.8 87.4H73v158h110zm18 0v245.4h238v-158H233.8z"></path></svg>
                <p>Parcel Tracking</p>
              </Link>
            </div>
            <div data-aos="zoom-in-up"
              data-aos-offset="100"
              data-aos-duration="600" className="flex justify-center pe-64">
              <Link href={"#"} className="bg-indigo-50  px-10 py-3 rounded hover:bg-indigo-950 hover:text-white  shadow-md">
                Explore All Our Products
              </Link>
            </div>
          </div>
          <div className={`lg:w-1/2 bg-gray-200`}>
            <div
              data-aos="zoom-in-up"
              data-aos-offset="100"
              data-aos-duration="600"
              className={`w-full hidden lg:flex flex-col `}
            >
              <p className="pb-10 text-gray-800 font-medium text-sm">
                Embrace the innovation and capabilities of our powerful, versatile
                cloud-based products. They work in harmony to fit right in with all your
                existing e-commerce solutions.
              </p>
              {images2.map((image, index) => (
                <Image
                  key={index}
                  loading="lazy"
                  src={image}
                  alt={`Image ${index + 1}`}
                  width={800}
                  height={800}
                  className={`rounded-md absolute object-cover bg-cover transition-transform top-20 ${selectedImage2 === index
                    ? 'delay-150 duration-300 opacity-100'
                    : 'opacity-0  transform translate-x-40 -z-50'
                    }`}
                />
              ))}
            </div>
          </div>

        </div>
      </section>
      {/* Order Management Section start ------------------------------------------------------------------*/}

      {/* Market place start ----------------------------------------------------------------------------------- */}
      <section>
        <EcomSolutions />
      </section>
      {/* Market place end----------------------------------------------------------------------------------- */}

      {/* grouth section start------------------------------------------------------------------------------------- */}
      <section className="bg-indigo-950 lg:bg-white text-gray-800 lg:mb-10  rounded-md">
        <div className="py-5 mx-auto flex flex-row   rounded-md">
          <div className="w-1/2 hidden lg:flex bg-indigo-950 rounded-lg">
            <Image loading="lazy" src={BusinessPro} alt="Business Image" className="rounded-none" />
          </div>
          <div className="w-full lg:w-1/2 bg-indigo-950 text-white py-5 px-5   rounded-md">
            <div data-aos="zoom-in-up"
              data-aos-offset="100"
              data-aos-duration="600" className="">
              <p className="py-2 text-stone-300 text-xl">Our growth is connected to yours</p>
              <p className="text-stone-300"> At our core, we re all about making your experience seamless and personal. From<br />
                speedy setup and round-the-clock local-time support in your language.</p>
            </div>
            <div data-aos="zoom-in-up"
              data-aos-offset="100"
              data-aos-duration="600" className="grid grid-cols-3 ">
              <div className=" p-5 lg:p-10 ">
                <p className="text-red-600 text-3xl">4</p>
                <p>Unique<br /> Products</p>
              </div>
              <div className="  p-5 lg:p-10  me-14 ">
                <p className="text-red-600 text-3xl">10+</p>
                <p>Ready <br />Integrations</p>
              </div>
              <div className="  p-5 lg:p-10  me-14 ">
                <p className="text-red-600 text-3xl">100</p>
                <p>ISO <br /> Certified</p>
              </div>
              <div className="  p-5 lg:p-10  ">
                <p className="text-red-600 text-3xl">10</p>
                <p>Countries <br /> Covered</p>
              </div>
              <div className="  p-5 lg:p-10  me-14 ">
                <p className="text-red-600 text-3xl">6</p>
                <p>Team <br /> Members</p>
              </div>
              <div className="  p-5 lg:p-10  me-14 ">
                <p className="text-red-600 text-3xl">1</p>
                <p>Leonido  <br />Team</p>
              </div>
            </div>
            <div data-aos="zoom-in-up"
              data-aos-offset="100"
              data-aos-duration="600" className="flex justify-center lg:justify-start">
              <button className="bg-white px-5 py-3  text-black rounded font-medium hover:bg-orange-400 hover:text-white">
                Know More
              </button>
            </div>
          </div>
        </div>
      </section>
      {/* grouth section End------------------------------------------------------------------------------------- */}

      <section className="bg-white text-gray-800 lg:mb-10  rounded-md">
        <div className="container  lg:py-5 mx-auto flex flex-col lg:flex-row justify-center   rounded-md">
          <div data-aos="zoom-in-up"
            data-aos-offset="100"
            data-aos-duration="600" className="w-full lg:1/3 flex justify-center flex-col bg-indigo-950 p-10 text-white">
            <p className="pt-2 font-medium text-xl">Leonido Referral Program</p>
            <p className="pt-2 text-gray-200">Refer Leonido s solutions to a friend, partner, contact,
              or acquaintance and earn a 10% commission on their
              first year subscription once they become our customer.</p>
          </div>
          <div className="w-1/6  justify-center hidden lg:flex">
            <span className="w-[10px] bg-yellow-400 rounded-md"></span>
          </div>
          <div data-aos="zoom-in-up"
            data-aos-offset="100"
            data-aos-duration="600" className="w-full lg:1/3 flex border justify-center flex-col bg-indigo-50 p-10 border-white text-black">
            <p className="pt-2 font-medium text-xl">Leonido API Developer Portal</p>
            <p className="pt-2 ">Leonidoo Developer Portal helps you access our entire
              API library to develop custom integrations & applications,
              and build capabilities to meet your specific needs.</p>
          </div>
        </div>
        <div className=" flex justify-center py-8">
          <button className="bg-indigo-50 font-semibold rounded-[5px] font-sans shadow px-5 py-3 text-black  hover:bg-orange-400 hover:text-white">
            EXPLORE MORE INSIGHTS
          </button>

        </div>

        {/* logo slide----------------------------------------------------------------------------------------------- */}
        <div className=" container flex mx-auto px-10  py-10 flex-col">
          <div className="flex flex-col">
            <p className="text-lg font-sans text-black font-semibold ">Join the  companies growing with us</p>
            <div className="2px bg-orange-400 h-2 w-28 rounded-sm my-1"></div>
          </div>
          <div data-aos="zoom-in-up"
            data-aos-offset="100"
            data-aos-duration="600" className="flex flex-rowjustify-center  lg:gap-24  py-10 ">
            <div className="my-auto">
              <Image loading="lazy" src={SkechersImg} alt="SkechersImg" width={100} height={100} />
            </div>
            <div className="my-auto">
              <Image loading="lazy" src={HpImg} alt="HpImg" width={50} height={50} />
            </div>
            <div className="my-auto">
              <Image loading="lazy" src={NestleImg} alt="NestleImg" width={50} height={50} />

            </div>
            <div className="my-auto">
              <Image loading="lazy" src={HmImg} alt="HmImg" />

            </div>
            <div className="my-auto">
              <Image loading="lazy" src={DhlImg} alt="DltImg" />

            </div>
            <div className="my-auto">
              <Image loading="lazy" src={FossilImg} alt="FossilImg" width={100} height={100} />

            </div>
            <div className="my-auto">
              <Image loading="lazy" src={PanasonicImg} alt="PanasonicImg" width={150} height={100} />

            </div>
          </div>
        </div>
      </section>


      {/* Footer Section start----------------------------------------------------------------------- */}
      <section>
        <Footer />
      </section>
      {/* Footer Section End----------------------------------------------------------------------- */}
    </>
  )
}
