'use client'
import HoreImg from "../assets/img/PosHardware/horeImg.png";
import StationImg from "../assets/img/PosHardware/Station Image.png";
import ScanerImg from "../assets/img/PosHardware/Scaner.png";
import SwiperImg from "../assets/img/PosHardware/swiper.png";
import CashdrawerImg from "../assets/img/PosHardware/cashdrawer.png";
import PrinterImg from "../assets/img/PosHardware/printer.png";
import DpoleImg from "../assets/img/PosHardware/pole.png";
import PosImg from "../assets/img/PosHardware/pos.png";
import MobPosImg from "../assets/img/PosHardware/mobilePos.png";
import Image from "next/image";
import Link from "next/link";
import Footer from "../components/footer";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from "react";

export default function ControlTower() {

    useEffect(() => {
        AOS.init({
            duration: 800,
            once: true,
        })
    }, []);

    return (
        <>

            {/* // -hero start----------------------------------------------------------------------------- */}
            <section className="bg-white text-gray-800 ">
                <div className=" text-black mx-auto">
                    <div className="flex ">
                        <div className="w-full lg:w-1/2 py-40 px-5 bg-indigo-950 text-center text-white flex justify-center flex-col  border border-black ">
                            <div data-aos="fade-up"
                                data-aos-offset="100"
                                data-aos-duration="600" className="flex z-10 mx-auto flex-col">
                                <h2 className="text-3xl text-left  lg:text-5xl font-normal">
                                    Point-of-sale
                                </h2>
                                <p className="my-5 text-left text-xl text-gray-400">
                                    A place where customer make payment for their<br />
                                    goods / Service
                                </p>
                                {/* <div className="flex justify-center lg:justify-start lg:left ">
                                <Link href={"#"} className="bg-indigo-50 px-5 py-3 rounded hover:bg-indigo-800 hover:text-white">
                                    Get A Demo
                                </Link>
                            </div> */}

                            </div>
                            <div className="py-3">
                                <div
                                    className="w-[60rem] h-[80rem] -bottom-[50rem] left-[-12rem] absolute 
                    mt-1 bg-indigo-950 origin-center rotate-45"
                                ></div>
                            </div>
                        </div>
                        <div className="hidden lg:flex ">
                            <Image loading="lazy" src={HoreImg} height={1200} alt="hero image" />
                        </div>

                    </div>
                </div>
            </section>
            {/* // -hero End----------------------------------------------------------------------------- */}

            <section id="features" className="bg-white z-10 text-gray-800  pt-10">
                <div className="container text-black mx-auto">
                    <h1 className="text-center text-black text-2xl font-semibold">POS Hardwares</h1>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 py-16  ">
                        <div data-aos="fade-up"
                            data-aos-offset="100"
                            data-aos-duration="600" className="bg-white border border-gray-200 p-5 rounded-md shadow-md">
                            <div className=" px-3">
                                <p className="lg:w-80 text-wrap lg:absolute"><span className="text-blue-500 text-xl">Station</span> is typically a computer
                                    or tablet or Mobile(MPOS) that can
                                    run the POS software</p>
                                <Image loading="lazy" className="ms-auto" src={StationImg} alt="Station" />
                                <div className="mx-auto flex pt-10 align ">
                                    <Link href={"#"} className="bg-indigo-50 px-5 py-3 rounded hover:bg-indigo-800 hover:text-white">
                                        Explore Product
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div data-aos="fade-up"
                            data-aos-offset="100"
                            data-aos-duration="600" className="bg-white border border-gray-200 p-5 rounded-md shadow-md ">
                            <div className="px-7">
                                <p className="lg:w-80 text-wrap lg:absolute"><span className="text-blue-500 text-xl">Credit Card Reader</span> create
                                    access to collect noncash payments
                                    from customers</p>
                                <Image loading="lazy" className="ms-auto" width={200} height={200} src={SwiperImg} alt="Station" />
                                <div className="">
                                    <Link href={"#"} className="bg-indigo-50 px-5 py-3 rounded hover:bg-indigo-800 hover:text-white">
                                        Explore Product
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div data-aos="fade-up"
                            data-aos-offset="100"
                            data-aos-duration="600" className="bg-white border border-gray-200 p-5 rounded-md shadow-md">
                            <div className="px-7">
                                <p className="lg:w-80 text-wrap lg:absolute"><span className="text-blue-500 text-xl">Barcode Scanner</span>  provides
                                    products input to station through software to identify the customers selection for purchase</p>
                                <Image loading="lazy" className="ms-auto bottom-16" width={200} height={200} src={ScanerImg} alt="Station" />
                                <div className="">
                                    <Link href={"#"} className="bg-indigo-50 px-5 py-3 rounded hover:bg-indigo-800 hover:text-white">
                                        Explore Product
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div data-aos="fade-up"
                            data-aos-offset="100"
                            data-aos-duration="600" className="bg-white border border-gray-200 p-5 rounded-md shadow-md">
                            <div className="px-7">
                                <p className="lg:w-80 text-wrap lg:absolute"><span className="text-blue-500 text-xl">Cash drawer</span>is exactly as it
                                    sounds―a physical drawer that
                                    keeps the collection cash</p>
                                <Image loading="lazy" className="ms-auto" src={CashdrawerImg} alt="Station" />
                                <div className="">
                                    <Link href={"#"} className="bg-indigo-50 px-5 py-3 rounded hover:bg-indigo-800 hover:text-white">
                                        Explore Product
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div data-aos="fade-up"
                            data-aos-offset="100"
                            data-aos-duration="600" className="bg-white border border-gray-200 p-5 rounded-md shadow-md">
                            <div className="px-7">
                                <p className="lg:w-80 text-wrap lg:absolute"><span className="text-blue-500 text-xl">Receipt printer</span>allows
                                    customer to receive a physical
                                    copy of the transaction details</p>
                                <Image loading="lazy" className="ms-auto" src={PrinterImg} alt="Station" />
                                <div className="">
                                    <Link href={"#"} className="bg-indigo-50 px-5 py-3 rounded hover:bg-indigo-800 hover:text-white">
                                        Explore Product
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div data-aos="fade-up"
                            data-aos-offset="100"
                            data-aos-duration="600" className="bg-white border border-gray-200 p-5 rounded-md shadow-md">
                            <div className="px-7">
                                <p className="lg:w-80 text-wrap lg:absolute"><span className="text-blue-500 text-xl">Display pole</span> shows the running
                                    total of scanned items which includes
                                    prices and other order information</p>
                                <Image loading="lazy" className="ms-auto" src={DpoleImg} alt="Station" />
                                <div className="">
                                    <Link href={"#"} className="bg-indigo-50 px-5 py-3 rounded hover:bg-indigo-800 hover:text-white">
                                        Explore Product
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="container text-black mx-auto">
                    <div className="border shadow-sm border-gray-200 flex flex-col lg:flex-row mx-2 mb-10">
                        <div data-aos="fade-up"
                            data-aos-offset="100"
                            data-aos-duration="600" className="lg:w-1/2 p-5 flex flex-col justify-center">
                            <h1 className="text-xl py-2 text-black font-semibold">POS System Software</h1>
                            <p className="text-gray-600">The function of the software is to process payments, manage
                                and track inventory, handle customer management, and
                                report on business activity using the hardware.</p>
                        </div>
                        <div data-aos="fade-up"
                            data-aos-offset="100"
                            data-aos-duration="600" className="w-1/2 p-5">
                            <Image loading="lazy" src={PosImg} alt="Pos Machine Image" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 mx-2 gap-10 mb-10">
                        <div data-aos="fade-up"
                            data-aos-offset="100"
                            data-aos-duration="600" className="p-5 border shadow-sm border-gray-200">
                            <h1 className="text-xl py-4 font-semibold">ON-PREMISE POS SOFTWARE</h1>
                            <p className="flex  my-auto"><span className="px-2 my-auto"><svg width="12" height="12" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g id="Dot 1">
                                    <path id="Vector" d="M8.88889 5C9.65804 5 10.4099 5.22808 11.0494 5.6554C11.689 6.08271 12.1874 6.69007 12.4818 7.40068C12.7761 8.11128 12.8531 8.8932 12.7031 9.64757C12.553 10.4019 12.1826 11.0949 11.6387 11.6387C11.0949 12.1826 10.4019 12.553 9.64757 12.7031C8.8932 12.8531 8.11128 12.7761 7.40068 12.4818C6.69007 12.1874 6.08271 11.689 5.6554 11.0494C5.22808 10.4099 5 9.65804 5 8.88889C5 7.85749 5.40972 6.86834 6.13903 6.13903C6.86834 5.40972 7.85749 5 8.88889 5Z" fill="black" />
                                    <path id="Vector_2" d="M8.88889 17.7778C7.13084 17.7778 5.41226 17.2565 3.95049 16.2797C2.48872 15.303 1.34941 13.9148 0.67663 12.2905C0.00385139 10.6663 -0.172178 8.87903 0.170802 7.15476C0.513781 5.43048 1.36037 3.84663 2.6035 2.6035C3.84663 1.36037 5.43048 0.513781 7.15476 0.170802C8.87903 -0.172178 10.6663 0.00385139 12.2905 0.67663C13.9148 1.34941 15.303 2.48872 16.2797 3.95049C17.2565 5.41226 17.7778 7.13084 17.7778 8.88889C17.7778 11.2464 16.8413 13.5073 15.1743 15.1743C13.5073 16.8413 11.2464 17.7778 8.88889 17.7778ZM8.88889 1.11112C7.35059 1.11112 5.84684 1.56727 4.56779 2.42191C3.28874 3.27654 2.29184 4.49126 1.70316 5.91247C1.11448 7.33367 0.960456 8.89752 1.26056 10.4063C1.56067 11.915 2.30143 13.3009 3.38917 14.3886C4.47692 15.4764 5.86278 16.2171 7.37152 16.5172C8.88027 16.8173 10.4441 16.6633 11.8653 16.0746C13.2865 15.4859 14.5012 14.489 15.3559 13.21C16.2105 11.9309 16.6667 10.4272 16.6667 8.88889C16.6667 6.8261 15.8472 4.84779 14.3886 3.38917C12.93 1.93056 10.9517 1.11112 8.88889 1.11112Z" fill="black" />
                                </g>
                            </svg>
                            </span>Benefits of investing in an on-premise POS software</p>
                            <p className="flex  my-auto"><span className="px-2 my-auto"><svg width="12" height="12" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g id="Dot 1">
                                    <path id="Vector" d="M8.88889 5C9.65804 5 10.4099 5.22808 11.0494 5.6554C11.689 6.08271 12.1874 6.69007 12.4818 7.40068C12.7761 8.11128 12.8531 8.8932 12.7031 9.64757C12.553 10.4019 12.1826 11.0949 11.6387 11.6387C11.0949 12.1826 10.4019 12.553 9.64757 12.7031C8.8932 12.8531 8.11128 12.7761 7.40068 12.4818C6.69007 12.1874 6.08271 11.689 5.6554 11.0494C5.22808 10.4099 5 9.65804 5 8.88889C5 7.85749 5.40972 6.86834 6.13903 6.13903C6.86834 5.40972 7.85749 5 8.88889 5Z" fill="black" />
                                    <path id="Vector_2" d="M8.88889 17.7778C7.13084 17.7778 5.41226 17.2565 3.95049 16.2797C2.48872 15.303 1.34941 13.9148 0.67663 12.2905C0.00385139 10.6663 -0.172178 8.87903 0.170802 7.15476C0.513781 5.43048 1.36037 3.84663 2.6035 2.6035C3.84663 1.36037 5.43048 0.513781 7.15476 0.170802C8.87903 -0.172178 10.6663 0.00385139 12.2905 0.67663C13.9148 1.34941 15.303 2.48872 16.2797 3.95049C17.2565 5.41226 17.7778 7.13084 17.7778 8.88889C17.7778 11.2464 16.8413 13.5073 15.1743 15.1743C13.5073 16.8413 11.2464 17.7778 8.88889 17.7778ZM8.88889 1.11112C7.35059 1.11112 5.84684 1.56727 4.56779 2.42191C3.28874 3.27654 2.29184 4.49126 1.70316 5.91247C1.11448 7.33367 0.960456 8.89752 1.26056 10.4063C1.56067 11.915 2.30143 13.3009 3.38917 14.3886C4.47692 15.4764 5.86278 16.2171 7.37152 16.5172C8.88027 16.8173 10.4441 16.6633 11.8653 16.0746C13.2865 15.4859 14.5012 14.489 15.3559 13.21C16.2105 11.9309 16.6667 10.4272 16.6667 8.88889C16.6667 6.8261 15.8472 4.84779 14.3886 3.38917C12.93 1.93056 10.9517 1.11112 8.88889 1.11112Z" fill="black" />
                                </g>
                            </svg>
                            </span>Low lifetime costs by avoiding fees for software and maintenance</p>
                            <p className="flex  my-auto"><span className="px-2 my-auto"><svg width="12" height="12" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g id="Dot 1">
                                    <path id="Vector" d="M8.88889 5C9.65804 5 10.4099 5.22808 11.0494 5.6554C11.689 6.08271 12.1874 6.69007 12.4818 7.40068C12.7761 8.11128 12.8531 8.8932 12.7031 9.64757C12.553 10.4019 12.1826 11.0949 11.6387 11.6387C11.0949 12.1826 10.4019 12.553 9.64757 12.7031C8.8932 12.8531 8.11128 12.7761 7.40068 12.4818C6.69007 12.1874 6.08271 11.689 5.6554 11.0494C5.22808 10.4099 5 9.65804 5 8.88889C5 7.85749 5.40972 6.86834 6.13903 6.13903C6.86834 5.40972 7.85749 5 8.88889 5Z" fill="black" />
                                    <path id="Vector_2" d="M8.88889 17.7778C7.13084 17.7778 5.41226 17.2565 3.95049 16.2797C2.48872 15.303 1.34941 13.9148 0.67663 12.2905C0.00385139 10.6663 -0.172178 8.87903 0.170802 7.15476C0.513781 5.43048 1.36037 3.84663 2.6035 2.6035C3.84663 1.36037 5.43048 0.513781 7.15476 0.170802C8.87903 -0.172178 10.6663 0.00385139 12.2905 0.67663C13.9148 1.34941 15.303 2.48872 16.2797 3.95049C17.2565 5.41226 17.7778 7.13084 17.7778 8.88889C17.7778 11.2464 16.8413 13.5073 15.1743 15.1743C13.5073 16.8413 11.2464 17.7778 8.88889 17.7778ZM8.88889 1.11112C7.35059 1.11112 5.84684 1.56727 4.56779 2.42191C3.28874 3.27654 2.29184 4.49126 1.70316 5.91247C1.11448 7.33367 0.960456 8.89752 1.26056 10.4063C1.56067 11.915 2.30143 13.3009 3.38917 14.3886C4.47692 15.4764 5.86278 16.2171 7.37152 16.5172C8.88027 16.8173 10.4441 16.6633 11.8653 16.0746C13.2865 15.4859 14.5012 14.489 15.3559 13.21C16.2105 11.9309 16.6667 10.4272 16.6667 8.88889C16.6667 6.8261 15.8472 4.84779 14.3886 3.38917C12.93 1.93056 10.9517 1.11112 8.88889 1.11112Z" fill="black" />
                                </g>
                            </svg>
                            </span>Best ROI (return of investment) by using open-source software without
                                recurring subscription fee</p>
                            <p className="flex  my-auto"><span className="px-2 my-auto"><svg width="12" height="12" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g id="Dot 1">
                                    <path id="Vector" d="M8.88889 5C9.65804 5 10.4099 5.22808 11.0494 5.6554C11.689 6.08271 12.1874 6.69007 12.4818 7.40068C12.7761 8.11128 12.8531 8.8932 12.7031 9.64757C12.553 10.4019 12.1826 11.0949 11.6387 11.6387C11.0949 12.1826 10.4019 12.553 9.64757 12.7031C8.8932 12.8531 8.11128 12.7761 7.40068 12.4818C6.69007 12.1874 6.08271 11.689 5.6554 11.0494C5.22808 10.4099 5 9.65804 5 8.88889C5 7.85749 5.40972 6.86834 6.13903 6.13903C6.86834 5.40972 7.85749 5 8.88889 5Z" fill="black" />
                                    <path id="Vector_2" d="M8.88889 17.7778C7.13084 17.7778 5.41226 17.2565 3.95049 16.2797C2.48872 15.303 1.34941 13.9148 0.67663 12.2905C0.00385139 10.6663 -0.172178 8.87903 0.170802 7.15476C0.513781 5.43048 1.36037 3.84663 2.6035 2.6035C3.84663 1.36037 5.43048 0.513781 7.15476 0.170802C8.87903 -0.172178 10.6663 0.00385139 12.2905 0.67663C13.9148 1.34941 15.303 2.48872 16.2797 3.95049C17.2565 5.41226 17.7778 7.13084 17.7778 8.88889C17.7778 11.2464 16.8413 13.5073 15.1743 15.1743C13.5073 16.8413 11.2464 17.7778 8.88889 17.7778ZM8.88889 1.11112C7.35059 1.11112 5.84684 1.56727 4.56779 2.42191C3.28874 3.27654 2.29184 4.49126 1.70316 5.91247C1.11448 7.33367 0.960456 8.89752 1.26056 10.4063C1.56067 11.915 2.30143 13.3009 3.38917 14.3886C4.47692 15.4764 5.86278 16.2171 7.37152 16.5172C8.88027 16.8173 10.4441 16.6633 11.8653 16.0746C13.2865 15.4859 14.5012 14.489 15.3559 13.21C16.2105 11.9309 16.6667 10.4272 16.6667 8.88889C16.6667 6.8261 15.8472 4.84779 14.3886 3.38917C12.93 1.93056 10.9517 1.11112 8.88889 1.11112Z" fill="black" />
                                </g>
                            </svg>
                            </span>Installed locally on our own hardware at our location</p>
                        </div>
                        <div data-aos="fade-up"
                            data-aos-offset="100"
                            data-aos-duration="600" className="p-5 border shadow-sm border-gray-200">
                            <h1 className="text-xl py-4  font-semibold">ON-PREMISE POS SOFTWARE</h1>
                            <p className="flex  my-auto"><span className="px-2 my-auto"><svg width="12" height="12" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g id="Dot 1">
                                    <path id="Vector" d="M8.88889 5C9.65804 5 10.4099 5.22808 11.0494 5.6554C11.689 6.08271 12.1874 6.69007 12.4818 7.40068C12.7761 8.11128 12.8531 8.8932 12.7031 9.64757C12.553 10.4019 12.1826 11.0949 11.6387 11.6387C11.0949 12.1826 10.4019 12.553 9.64757 12.7031C8.8932 12.8531 8.11128 12.7761 7.40068 12.4818C6.69007 12.1874 6.08271 11.689 5.6554 11.0494C5.22808 10.4099 5 9.65804 5 8.88889C5 7.85749 5.40972 6.86834 6.13903 6.13903C6.86834 5.40972 7.85749 5 8.88889 5Z" fill="black" />
                                    <path id="Vector_2" d="M8.88889 17.7778C7.13084 17.7778 5.41226 17.2565 3.95049 16.2797C2.48872 15.303 1.34941 13.9148 0.67663 12.2905C0.00385139 10.6663 -0.172178 8.87903 0.170802 7.15476C0.513781 5.43048 1.36037 3.84663 2.6035 2.6035C3.84663 1.36037 5.43048 0.513781 7.15476 0.170802C8.87903 -0.172178 10.6663 0.00385139 12.2905 0.67663C13.9148 1.34941 15.303 2.48872 16.2797 3.95049C17.2565 5.41226 17.7778 7.13084 17.7778 8.88889C17.7778 11.2464 16.8413 13.5073 15.1743 15.1743C13.5073 16.8413 11.2464 17.7778 8.88889 17.7778ZM8.88889 1.11112C7.35059 1.11112 5.84684 1.56727 4.56779 2.42191C3.28874 3.27654 2.29184 4.49126 1.70316 5.91247C1.11448 7.33367 0.960456 8.89752 1.26056 10.4063C1.56067 11.915 2.30143 13.3009 3.38917 14.3886C4.47692 15.4764 5.86278 16.2171 7.37152 16.5172C8.88027 16.8173 10.4441 16.6633 11.8653 16.0746C13.2865 15.4859 14.5012 14.489 15.3559 13.21C16.2105 11.9309 16.6667 10.4272 16.6667 8.88889C16.6667 6.8261 15.8472 4.84779 14.3886 3.38917C12.93 1.93056 10.9517 1.11112 8.88889 1.11112Z" fill="black" />
                                </g>
                            </svg>
                            </span>Benefits of investing in an on-premise POS software</p>
                            <p className="flex  my-auto"><span className="px-2 my-auto"><svg width="12" height="12" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g id="Dot 1">
                                    <path id="Vector" d="M8.88889 5C9.65804 5 10.4099 5.22808 11.0494 5.6554C11.689 6.08271 12.1874 6.69007 12.4818 7.40068C12.7761 8.11128 12.8531 8.8932 12.7031 9.64757C12.553 10.4019 12.1826 11.0949 11.6387 11.6387C11.0949 12.1826 10.4019 12.553 9.64757 12.7031C8.8932 12.8531 8.11128 12.7761 7.40068 12.4818C6.69007 12.1874 6.08271 11.689 5.6554 11.0494C5.22808 10.4099 5 9.65804 5 8.88889C5 7.85749 5.40972 6.86834 6.13903 6.13903C6.86834 5.40972 7.85749 5 8.88889 5Z" fill="black" />
                                    <path id="Vector_2" d="M8.88889 17.7778C7.13084 17.7778 5.41226 17.2565 3.95049 16.2797C2.48872 15.303 1.34941 13.9148 0.67663 12.2905C0.00385139 10.6663 -0.172178 8.87903 0.170802 7.15476C0.513781 5.43048 1.36037 3.84663 2.6035 2.6035C3.84663 1.36037 5.43048 0.513781 7.15476 0.170802C8.87903 -0.172178 10.6663 0.00385139 12.2905 0.67663C13.9148 1.34941 15.303 2.48872 16.2797 3.95049C17.2565 5.41226 17.7778 7.13084 17.7778 8.88889C17.7778 11.2464 16.8413 13.5073 15.1743 15.1743C13.5073 16.8413 11.2464 17.7778 8.88889 17.7778ZM8.88889 1.11112C7.35059 1.11112 5.84684 1.56727 4.56779 2.42191C3.28874 3.27654 2.29184 4.49126 1.70316 5.91247C1.11448 7.33367 0.960456 8.89752 1.26056 10.4063C1.56067 11.915 2.30143 13.3009 3.38917 14.3886C4.47692 15.4764 5.86278 16.2171 7.37152 16.5172C8.88027 16.8173 10.4441 16.6633 11.8653 16.0746C13.2865 15.4859 14.5012 14.489 15.3559 13.21C16.2105 11.9309 16.6667 10.4272 16.6667 8.88889C16.6667 6.8261 15.8472 4.84779 14.3886 3.38917C12.93 1.93056 10.9517 1.11112 8.88889 1.11112Z" fill="black" />
                                </g>
                            </svg>
                            </span>Low lifetime costs by avoiding fees for software and maintenance</p>
                            <p className="flex  my-auto"><span className="px-2 my-auto"><svg width="12" height="12" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g id="Dot 1">
                                    <path id="Vector" d="M8.88889 5C9.65804 5 10.4099 5.22808 11.0494 5.6554C11.689 6.08271 12.1874 6.69007 12.4818 7.40068C12.7761 8.11128 12.8531 8.8932 12.7031 9.64757C12.553 10.4019 12.1826 11.0949 11.6387 11.6387C11.0949 12.1826 10.4019 12.553 9.64757 12.7031C8.8932 12.8531 8.11128 12.7761 7.40068 12.4818C6.69007 12.1874 6.08271 11.689 5.6554 11.0494C5.22808 10.4099 5 9.65804 5 8.88889C5 7.85749 5.40972 6.86834 6.13903 6.13903C6.86834 5.40972 7.85749 5 8.88889 5Z" fill="black" />
                                    <path id="Vector_2" d="M8.88889 17.7778C7.13084 17.7778 5.41226 17.2565 3.95049 16.2797C2.48872 15.303 1.34941 13.9148 0.67663 12.2905C0.00385139 10.6663 -0.172178 8.87903 0.170802 7.15476C0.513781 5.43048 1.36037 3.84663 2.6035 2.6035C3.84663 1.36037 5.43048 0.513781 7.15476 0.170802C8.87903 -0.172178 10.6663 0.00385139 12.2905 0.67663C13.9148 1.34941 15.303 2.48872 16.2797 3.95049C17.2565 5.41226 17.7778 7.13084 17.7778 8.88889C17.7778 11.2464 16.8413 13.5073 15.1743 15.1743C13.5073 16.8413 11.2464 17.7778 8.88889 17.7778ZM8.88889 1.11112C7.35059 1.11112 5.84684 1.56727 4.56779 2.42191C3.28874 3.27654 2.29184 4.49126 1.70316 5.91247C1.11448 7.33367 0.960456 8.89752 1.26056 10.4063C1.56067 11.915 2.30143 13.3009 3.38917 14.3886C4.47692 15.4764 5.86278 16.2171 7.37152 16.5172C8.88027 16.8173 10.4441 16.6633 11.8653 16.0746C13.2865 15.4859 14.5012 14.489 15.3559 13.21C16.2105 11.9309 16.6667 10.4272 16.6667 8.88889C16.6667 6.8261 15.8472 4.84779 14.3886 3.38917C12.93 1.93056 10.9517 1.11112 8.88889 1.11112Z" fill="black" />
                                </g>
                            </svg>
                            </span>Best ROI (return of investment) by using open-source software without
                                recurring subscription fee</p>
                            <p className="flex  my-auto"><span className="px-2 my-auto"><svg width="12" height="12" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g id="Dot 1">
                                    <path id="Vector" d="M8.88889 5C9.65804 5 10.4099 5.22808 11.0494 5.6554C11.689 6.08271 12.1874 6.69007 12.4818 7.40068C12.7761 8.11128 12.8531 8.8932 12.7031 9.64757C12.553 10.4019 12.1826 11.0949 11.6387 11.6387C11.0949 12.1826 10.4019 12.553 9.64757 12.7031C8.8932 12.8531 8.11128 12.7761 7.40068 12.4818C6.69007 12.1874 6.08271 11.689 5.6554 11.0494C5.22808 10.4099 5 9.65804 5 8.88889C5 7.85749 5.40972 6.86834 6.13903 6.13903C6.86834 5.40972 7.85749 5 8.88889 5Z" fill="black" />
                                    <path id="Vector_2" d="M8.88889 17.7778C7.13084 17.7778 5.41226 17.2565 3.95049 16.2797C2.48872 15.303 1.34941 13.9148 0.67663 12.2905C0.00385139 10.6663 -0.172178 8.87903 0.170802 7.15476C0.513781 5.43048 1.36037 3.84663 2.6035 2.6035C3.84663 1.36037 5.43048 0.513781 7.15476 0.170802C8.87903 -0.172178 10.6663 0.00385139 12.2905 0.67663C13.9148 1.34941 15.303 2.48872 16.2797 3.95049C17.2565 5.41226 17.7778 7.13084 17.7778 8.88889C17.7778 11.2464 16.8413 13.5073 15.1743 15.1743C13.5073 16.8413 11.2464 17.7778 8.88889 17.7778ZM8.88889 1.11112C7.35059 1.11112 5.84684 1.56727 4.56779 2.42191C3.28874 3.27654 2.29184 4.49126 1.70316 5.91247C1.11448 7.33367 0.960456 8.89752 1.26056 10.4063C1.56067 11.915 2.30143 13.3009 3.38917 14.3886C4.47692 15.4764 5.86278 16.2171 7.37152 16.5172C8.88027 16.8173 10.4441 16.6633 11.8653 16.0746C13.2865 15.4859 14.5012 14.489 15.3559 13.21C16.2105 11.9309 16.6667 10.4272 16.6667 8.88889C16.6667 6.8261 15.8472 4.84779 14.3886 3.38917C12.93 1.93056 10.9517 1.11112 8.88889 1.11112Z" fill="black" />
                                </g>
                            </svg>
                            </span>Installed locally on our own hardware at our location</p>
                        </div>

                    </div>
                </div>

                <div className="container text-black mx-auto flex flex-col lg:flex-row py-20">
                    <Image loading="lazy" data-aos="fade-up"
                        data-aos-offset="100"
                        data-aos-duration="600" src={MobPosImg} alt="User Image" />
                    <div data-aos="fade-up"
                        data-aos-offset="100"
                        data-aos-duration="600" className="flex flex-col justify-center py-10 px-5 ">
                        <h1 className="text-2xl font-semibold text-black">
                            Mobile POS
                        </h1>
                        <p className="text-black py-3 lg:w-[30rem]">solutions make it possible for you to do business just about
                            anywhere. A mPOS runs on an app on your phone, laptop, or
                            tablet to process payments.</p>
                    </div>

                </div>

                <div data-aos="fade-up"
                    data-aos-offset="100"
                    data-aos-duration="600" className="flex justify-center pb-10">
                    <Link href={"#"} className="bg-indigo-50 px-5 py-3 rounded hover:bg-indigo-800 hover:text-white">
                        EXPLORE MORE INSIGHTS
                    </Link>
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
