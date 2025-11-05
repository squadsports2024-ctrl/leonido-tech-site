'use client'
import { useEffect } from "react";

import Banner from "../assets/img/Vending-machine/banner.png"

import RangeOne from "../assets/img/Vending-machine/rangeOne.png";
import RangeTwo from "../assets/img/Vending-machine/rangeTwo.png";

import Refreshing from "../assets/img/Vending-machine/Refreshing.png";

import HealthOne from "../assets/img/Vending-machine/HealthOne.png";
import HealthTwo from "../assets/img/Vending-machine/HealthTwo.png";

import PantryOne from "../assets/img/Vending-machine/PantryOne.png";
import PantryTwo from "../assets/img/Vending-machine/PantryTwo.png";

import pushImg from "../assets/img/Vending-machine/PushImgTwo.png";

import CashImg from "../assets/img/Vending-machine/Cash.png";
import UPIWalletImg from "../assets/img/Vending-machine/UPI Wallet.png";
import creditCardImg from "../assets/img/Vending-machine/creditCard.png";
import LeonidowalletImg from "../assets/img/Vending-machine/Leonido wallet.png";
import CardImg from "../assets/img/Vending-machine/Card.png";

import B2B from "../assets/img/warehouseManagementImg/B2B.png";
import SyncInventory from "../assets/img/warehouseManagementImg/SyncInventory.png";
import Access from "../assets/img/warehouseManagementImg/Access.png";
import AutomateWare from "../assets/img/warehouseManagementImg/AutomateWare.png";
import Moniter from "../assets/img/warehouseManagementImg/Monitore.png";

// scroll Img
import amul from '../assets/img/Vending-machine/AddImg/amul.png';
import britannia from '../assets/img/Vending-machine/AddImg/britannia.png';
import cadbbury from '../assets/img/Vending-machine/AddImg/cadbbury.png';
import cocacola from '../assets/img/Vending-machine/AddImg/cocacola.png';
import itc from '../assets/img/Vending-machine/AddImg/itc.png';
import nestle from '../assets/img/Vending-machine/AddImg/nestle.png';
import redbull from '../assets/img/Vending-machine/AddImg/redbull.png';


import FossilImg from '../assets/img/scrollImg/Fossil.png';
import HmImg from '../assets/img/scrollImg/Hm.png';
import HpImg from '../assets/img/scrollImg/Hp.png';
import NestleImg from '../assets/img/scrollImg/Nestle.png';
import PanasonicImg from '../assets/img/scrollImg/Panasonic.png';
import SkechersImg from '../assets/img/scrollImg/Skechers.png';
import Image from "next/image";
import Link from "next/link";
import Footer from "../components/footer";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { GrapSvg, PassingArrowSvg, PaySvg, QRScanSvg, SelectSvg } from "../assets/svg";


export default function VendingMachine() {

    useEffect(() => {
        AOS.init({
            duration: 800,
            once: true,
        })
    }, []);

    return (
        <>

            {/* // -hero start----------------------------------------------------------------------------- */}
            <section className="bg-white text-gray-800 pt-20 lg:pt-10">
                <div className="text-black mx-auto relative">
                    <div className="flex relative ">
                        <Image
                            loading="lazy"
                            alt={`Banner`}
                            src={Banner}
                            className="object-cover w-full h-full "
                        />
                        <div className="absolute inset-0 bg-gray-900 opacity-40"></div>
                        <div className="text-white absolute inset-0 flex items-center justify-center flex-col ">
                            <h1 className="text-4xl font-bold">Vending Machine</h1>
                            <p className="text-lg font-normal text-center lg:w-1/4 py-5">An automated machine which is intended to
                                provide the users with a diverse range of
                                <br />products</p>
                        </div>
                    </div>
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
                </div>

            </section>
            {/* // -hero End----------------------------------------------------------------------------- */}


            {/* All order Procsse Section start -------------------------------------------------------------------------------- */}
            <section className="bg-white text-gray-800 mb-10">
                <div data-aos="fade-left"
                    data-aos-offset="100"
                    data-aos-duration="600" className="container py-5 mx-auto flex flex-col">
                    <div className="w-full flex flex-col lg:flex-row">
                        <div className="lg:w-1/2 py-5 px-5 lg:px-14 flex justify justify-center flex-col">
                            <h4 className="text-2xl py-5 ">Curated Range of Meals and
                                Snacks</h4>
                            <ul className="list-disc list-inside">
                                <li className="text-md py-2 ">Ready to Eat (RTE) Meals: Rajma Chawal, Khichdi, Biryani, Pasta,
                                    Schezwan Fried Rice, Soups</li>
                                <li className="text-md py-2 "> Breakfast/All day dining items: Sandwiches, Wraps and Rolls,
                                    Upma, Poha, Noodles, Oats</li>
                                <li className="text-md py-2 "> Healthy Snacks: Makhana range, Popcorns, Baked Snacks,
                                    Nuts/Trail mix</li>
                                <li className="text-md py-2 "> Desserts and Confectionaries: Chocolates, Energy bars, Chikki,
                                    Granola bars, Cake, Cookies</li>

                            </ul>
                        </div>
                        <div className="lg:w-1/2 px-5 lg:px-16 flex">
                            <Image loading="lazy" className={"rounded"} src={RangeOne} alt="All Orders" />
                            <Image loading="lazy" className={"rounded  hidden lg:flex"} src={RangeTwo} alt="All Orders" />
                        </div>
                    </div>
                </div>

                <div data-aos="fade-right"
                    data-aos-offset="100"
                    data-aos-duration="600" className="container py-5 mx-auto flex flex-col">
                    <div className="w-full flex flex-col lg:flex-row">
                        <div className=" w-full hidden lg:flex lg:w-1/2 px-16 ">
                            <Image loading="lazy" className={"rounded"} src={Refreshing} alt="All Orders" />
                        </div>
                        <div className="w-full lg:w-1/2 py-5 px-5 lg:px-14 flex justify justify-center flex-col">
                            <h4 className="text-2xl py-5 ">Refreshing Range of Beverages</h4>
                            <ul className="list-disc list-inside">
                                <li className="text-md py-2 ">Healthy & Nutritious Juices</li>
                                <li className="text-md py-2 ">Energy Drinks</li>
                                <li className="text-md py-2 ">Indian Beverages like Lassi & Chaas</li>
                                <li className="text-md py-2 ">Milk based beverages (Cold Coffee, Milkshakes)</li>
                                <li className="text-md py-2 ">Packaged Drinking Water</li>
                                <li className="text-md py-2 ">Aerated Cold Beverages</li>

                            </ul>
                        </div>
                        <div className=" w-full flex lg:hidden lg:w-1/2 px-5 lg:px-16 ">
                            <Image loading="lazy" className={"rounded"} src={Refreshing} alt="All Orders" />
                        </div>
                    </div>
                </div>

                <div data-aos="fade-left"
                    data-aos-offset="100"
                    data-aos-duration="600" className="container py-5 mx-auto flex flex-col">
                    <div className="w-full flex  flex-col lg:flex-row">
                        <div className="w-full lg:w-1/2 py-5 px-5 lg:px-14 flex justify justify-center flex-col">
                            <h4 className="text-2xl py-5 ">Health and Personal Care</h4>
                            <h4 className="text-xl py-5 ">Product Categories:</h4>
                            <ul className="list-disc list-inside">
                                <li className="text-md py-2 ">Sanitary Healthcare</li>
                                <li className="text-md py-2 ">Face Masks, Gloves & PPE Kits</li>
                                <li className="text-md py-2 ">Sanitizers</li>
                                <li className="text-md py-2 ">Facial Wet Wipes</li>
                                <li className="text-md py-2 ">Contraceptive Healthcare</li>
                            </ul>
                        </div>
                        <div className="w-full flex lg:w-1/2 px-5 lg:px-16">
                            <Image loading="lazy" className={"rounded"} src={HealthOne} alt="All Orders" />
                            <Image loading="lazy" className={"rounded"} src={HealthTwo} alt="All Orders" />
                        </div>
                    </div>
                </div>

                <div data-aos="fade-right"
                    data-aos-offset="100"
                    data-aos-duration="600" className="container z-20 relative bg-white py-5 mx-auto flex flex-col ">
                    <div className="w-full flex  flex-col lg:flex-row ">
                        <div className="w-full hidden lg:flex lg:w-1/2 px-16 ">
                            <Image loading="lazy" className={"rounded"} src={PantryOne} alt="All Orders" />
                            <Image loading="lazy" className={"rounded"} src={PantryTwo} alt="All Orders" />
                        </div>
                        <div className="w-full lg:w-1/2 py-5 px-5 lg:px-14 flex justify justify-center flex-col">
                            <h4 className="text-2xl py-5 ">Pantry Supply Services</h4>
                            <h4 className="text-xl py-5 ">Product Categories:</h4>
                            <ul className="list-disc list-inside">
                                <li className="text-md py-2 ">Bottled Water</li>
                                <li className="text-md py-2 ">Healthy Snacks & Biscuits (Retail & Bulk Packs)</li>
                                <li className="text-md py-2 ">Ready To Eat Meals – Breakfast/All Day Dining</li>
                                <li className="text-md py-2 ">Tea & Coffee Essentials</li>
                                <li className="text-md py-2 ">Beverages</li>
                            </ul>
                        </div>
                        <div className=" w-full flex lg:hidden lg:w-1/2 px-5 lg:px-16 ">
                            <Image loading="lazy" className={"rounded"} src={PantryOne} alt="All Orders" />
                            <Image loading="lazy" className={"rounded"} src={PantryTwo} alt="All Orders" />
                        </div>
                    </div>
                </div>
            </section>
            {/* All order Procsse Section start -------------------------------------------------------------------------------- */}
            <section className="bg-gray-200 text-gray-800 ">
                <div className="bg-indigo-300 py-10 relative z-10 overflow-hidden">
                    <h1 className="text-center text-3xl font-medium">Why Should You Choose Us ?</h1>
                    <div className="container z-10 flex mx-auto ">
                        <div className="hidden lg:flex lg:w-2/5">
                            <Image src={pushImg} alt="vending_image" />
                        </div>
                        <div className="w-full lg:w-3/5 my-auto">
                            <div className="hover:shadow-2xl flex justify-center">
                                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:bg-white p-10 rounded-lg ">
                                    <div className="py-5 px-14 flex-col  justify-center grid  content-between">
                                        <div className=" mx-auto">
                                            <svg width="111" height="88" viewBox="0 0 111 88" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <g id="crown">
                                                    <g id="Group" opacity="0.2" filter="url(#filter0_f_1090_819)">
                                                        <g id="Group_2">
                                                            <path id="Vector" d="M91.1748 73.9778V77H10.9717V73.9778H91.1748Z" fill="black" />
                                                        </g>
                                                    </g>
                                                    <g id="Group_3">
                                                        <g id="Group_4">
                                                            <path id="Vector_2" d="M89.238 16.9601C88.643 19.26 86.2723 20.6488 83.9431 20.0612C81.614 19.4736 80.2075 17.1329 80.8024 14.833C81.3974 12.5331 83.7672 11.1443 86.0973 11.7319C88.4264 12.3195 89.8329 14.6602 89.238 16.9601Z" fill="#C58633" />
                                                        </g>
                                                        <g id="Group_5">
                                                            <path id="Vector_3" d="M94.6972 47.5681C88.4407 44.9822 86.8151 21.7442 86.4334 13.4932C86.3944 12.6448 85.3099 12.3612 84.8793 13.0865C80.6806 20.1403 68.3741 39.7352 61.6737 38.9316C59.698 38.6945 63.2229 50.8607 63.2229 50.8607L85.7066 56.7409C85.7066 56.7409 96.034 48.1207 94.6972 47.5681Z" fill="#C58633" />
                                                        </g>
                                                        <g id="Group_6">
                                                            <path id="Vector_4" d="M30.7307 16.9601C31.3256 19.26 33.6963 20.6488 36.0255 20.0612C38.3547 19.4736 39.7611 17.1329 39.1662 14.833C38.5712 12.5331 36.2006 11.1443 33.8714 11.7319C31.5422 12.3195 30.1357 14.6602 30.7307 16.9601Z" fill="#C58633" />
                                                        </g>
                                                        <g id="Group_7">
                                                            <path id="Vector_5" d="M26.3601 47.5681C32.6167 44.9822 34.2422 21.7442 34.6239 13.4932C34.6629 12.6448 35.7466 12.3612 36.1789 13.0865C40.3768 20.1403 52.6832 39.7352 59.3837 38.9316C61.3594 38.6945 57.8345 50.8607 57.8345 50.8607L35.3508 56.7409C35.3508 56.7409 25.0234 48.1207 26.3601 47.5681Z" fill="#C58633" />
                                                        </g>
                                                        <g id="Group_8">
                                                            <path id="Vector_6" d="M104.384 23.6877C98.6927 29.8531 86.9679 41.4709 80.2135 40.5385C72.0626 39.4122 63.2976 12.3413 60.4175 2.66894C60.1212 1.67383 58.7579 1.67383 58.4608 2.66894C55.5807 12.3413 46.8166 39.4122 38.6648 40.5385C31.9112 41.4709 20.1881 29.8555 14.4958 23.6893C13.9108 23.0552 12.9118 23.7309 13.2437 24.5353C15.8708 30.8987 21.0793 43.3176 21.0793 57.4162V68.5637H97.8023V57.4162C97.8023 43.1913 103.01 30.8963 105.636 24.5336C105.968 23.7284 104.969 23.0536 104.384 23.6877Z" fill="#E9B442" />
                                                        </g>
                                                        <g id="Group_9">
                                                            <path id="Vector_7" d="M37.9801 40.51C32.974 39.8751 26.2188 34.7504 20.7979 29.8694C23.2308 36.4839 26.179 46.1236 26.179 56.774V67.4896H39.3019V56.774C39.3019 50.9297 38.7352 45.4162 37.9801 40.51Z" fill="#EEC77A" />
                                                        </g>
                                                        <g id="Group_10">
                                                            <path id="Vector_8" d="M105.556 26.926C105.896 26.1281 105.627 25.2389 104.9 24.763C104.174 24.2878 103.251 24.3962 102.65 25.0238C92.6086 35.5698 84.3307 41.2805 79.8906 40.6904C73.9627 39.8958 66.4382 21.992 61.3732 5.50054C61.111 4.64724 60.3335 4.07349 59.439 4.07349C58.5445 4.07349 57.7679 4.64724 57.5048 5.50136C52.4398 21.992 44.9154 39.8958 38.9875 40.6904C34.5672 41.2862 26.2769 35.5739 16.2299 25.0246C15.6292 24.3962 14.7056 24.2878 13.9787 24.7638C13.2527 25.2397 12.9838 26.1289 13.3232 26.9268L15.2052 26.1305C15.2417 26.2193 15.2209 26.3905 15.1014 26.4687C14.9811 26.547 14.8135 26.4997 14.7471 26.4296C20.919 32.9096 32.331 43.648 39.2596 42.71C47.3848 41.6219 55.4038 19.3049 59.4191 6.09875C63.4742 19.3049 71.4932 41.6219 79.6193 42.71C79.9039 42.7491 80.1968 42.767 80.498 42.767C87.498 42.767 98.2146 32.6431 104.133 26.428C104.066 26.4981 103.899 26.5462 103.778 26.4679C103.659 26.3889 103.637 26.2177 103.675 26.1289L105.556 26.926Z" fill="#F1D49C" />
                                                        </g>
                                                        <g id="Group_11">
                                                            <path id="Vector_9" d="M63.8502 5.73838C63.8502 8.90708 61.8073 11.4759 59.2864 11.4759C56.7656 11.4759 54.7227 8.90708 54.7227 5.73838C54.7227 2.56968 56.7656 0 59.2864 0C61.8073 0 63.8502 2.56968 63.8502 5.73838Z" fill="#E9B442" />
                                                        </g>
                                                        <g id="Group_12">
                                                            <path id="Vector_10" d="M59.9844 0.848389C61.8389 0.848389 63.3417 2.77259 63.3417 5.14749C63.3417 7.52238 61.8389 9.44659 59.9844 9.44659C63.5914 9.44659 66.5164 7.52238 66.5164 5.14749C66.5164 2.77259 63.5914 0.848389 59.9844 0.848389Z" fill="#C58633" />
                                                        </g>
                                                        <g id="Group_13">
                                                            <path id="Vector_11" d="M57.7458 5.14749C57.7458 2.77259 58.749 0.848389 59.9846 0.848389C57.5799 0.848389 55.6299 2.77259 55.6299 5.14749C55.6299 7.52238 57.5799 9.44659 59.9846 9.44659C58.749 9.44659 57.7458 7.52238 57.7458 5.14749Z" fill="#F1D49C" />
                                                        </g>
                                                        <g id="Group_14">
                                                            <path id="Vector_12" d="M108.473 25.0683C108.473 28.3022 106.429 30.9232 103.908 30.9232C101.388 30.9232 99.3442 28.3022 99.3442 25.0683C99.3442 21.8352 101.388 19.2134 103.908 19.2134C106.429 19.2134 108.473 21.8352 108.473 25.0683Z" fill="#E9B442" />
                                                        </g>
                                                        <g id="Group_15">
                                                            <path id="Vector_13" d="M104.661 19.2134C106.46 19.2134 107.92 21.8344 107.92 25.0683C107.92 28.3014 106.46 30.9232 104.661 30.9232C108.161 30.9232 111 28.3014 111 25.0683C111 21.8344 108.161 19.2134 104.661 19.2134Z" fill="#C58633" />
                                                        </g>
                                                        <g id="Group_16">
                                                            <path id="Vector_14" d="M102.375 25.5707C102.375 23.1958 103.378 21.2708 104.614 21.2708C102.21 21.2708 100.259 23.1958 100.259 25.5707C100.259 27.9447 102.21 29.869 104.614 29.869C103.378 29.869 102.375 27.9447 102.375 25.5707Z" fill="#F1D49C" />
                                                        </g>
                                                        <g id="Group_17">
                                                            <path id="Vector_15" d="M20.798 25.0326C20.798 27.7033 18.6049 29.8695 15.8998 29.8695C13.1939 29.8695 11 27.7033 11 25.0326C11 22.361 13.1939 20.1956 15.8998 20.1956C18.6049 20.1956 20.798 22.361 20.798 25.0326Z" fill="#E9B442" />
                                                        </g>
                                                        <g id="Group_18">
                                                            <path id="Vector_16" d="M14.2661 20.1956C16.1207 20.1956 17.6242 22.361 17.6242 25.0326C17.6242 27.7041 16.1207 29.8695 14.2661 29.8695C17.8732 29.8695 20.7981 27.7041 20.7981 25.0326C20.7981 22.361 17.8732 20.1956 14.2661 20.1956Z" fill="#C58633" />
                                                        </g>
                                                        <g id="Group_19">
                                                            <path id="Vector_17" d="M13.1169 25.5707C13.1169 23.1958 14.1193 21.2708 15.3557 21.2708C12.951 21.2708 11.001 23.1958 11.001 25.5707C11.001 27.9447 12.951 29.869 15.3557 29.869C14.1193 29.869 13.1169 27.9447 13.1169 25.5707Z" fill="#F1D49C" />
                                                        </g>
                                                        <g id="Group_20">
                                                            <path id="Vector_18" d="M98.0827 58.8909H98.0819H21.8857V65.3399H98.0819H98.0827V58.8909Z" fill="#C58633" />
                                                        </g>
                                                        <g id="Group_21">
                                                            <path id="Vector_19" d="M99.0935 73.9388H22.5373C21.0014 73.9388 19.7559 72.4962 19.7559 70.7196C19.7559 68.9404 21.0014 67.4995 22.5373 67.4995H99.0935C100.63 67.4995 101.875 68.9404 101.875 70.7196C101.875 72.4962 100.63 73.9388 99.0935 73.9388Z" fill="#E9B442" />
                                                        </g>
                                                        <g id="Group_22">
                                                            <path id="Vector_20" d="M98.5831 63.19H22.4741C20.9465 63.19 19.7085 61.7467 19.7085 59.9659C19.7085 58.1843 20.9465 56.741 22.4741 56.741H98.5831C100.111 56.741 101.349 58.1843 101.349 59.9659C101.349 61.7467 100.111 63.19 98.5831 63.19Z" fill="#E9B442" />
                                                        </g>
                                                        <g id="Group_23">
                                                            <path id="Vector_21" d="M22.4741 57.6006H98.5831C99.8701 57.6006 100.942 58.1499 101.251 58.8899C101.308 58.7514 101.349 58.6088 101.349 58.4596C101.349 57.5102 100.111 56.74 98.5831 56.74H22.4741C20.9474 56.74 19.7085 57.5102 19.7085 58.4596C19.7085 58.6088 19.7492 58.7514 19.8072 58.8899C20.1159 58.1499 21.1872 57.6006 22.4741 57.6006Z" fill="#F1D49C" />
                                                        </g>
                                                        <g id="Group_24">
                                                            <path id="Vector_22" d="M22.4741 68.3496H98.5831C99.8701 68.3496 100.942 68.899 101.251 69.639C101.308 69.5004 101.349 69.3578 101.349 69.2095C101.349 68.2592 100.111 67.489 98.5831 67.489H22.4741C20.9474 67.489 19.7085 68.2592 19.7085 69.2095C19.7085 69.3578 19.7492 69.5004 19.8072 69.639C20.1159 68.899 21.1872 68.3496 22.4741 68.3496Z" fill="#F1D49C" />
                                                        </g>
                                                    </g>
                                                </g>
                                                <defs>
                                                    <filter id="filter0_f_1090_819" x="0.651123" y="63.6572" width="100.844" height="23.6633" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                                                        <feFlood flood-opacity="0" result="BackgroundImageFix" />
                                                        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                                                        <feGaussianBlur stdDeviation="5.16028" result="effect1_foregroundBlur_1090_819" />
                                                    </filter>
                                                </defs>
                                            </svg>
                                        </div>
                                        <p className="text-center">Nutritious Branded F&B
                                            merchandise</p>
                                    </div>
                                    <div className="py-5 px-14 flex-col  justify-center grid  content-between">
                                        <div className="mx-auto ">
                                            <svg width="111" height="88" viewBox="0 0 80 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <g id="thumbs up">
                                                    <g id="Group">
                                                        <path id="Vector" d="M12.6501 52.1739C15.0681 52.226 16.985 54.1611 16.931 56.4944L16.1647 89.6417C16.1107 91.9751 14.1064 93.8248 11.6883 93.7727L5.31785 93.6356C2.89976 93.5835 0.982898 91.6494 1.03684 89.316L1.8032 56.1688C1.85714 53.8354 3.86151 51.9847 6.2796 52.0368L12.6501 52.1739ZM23.7675 53.6606C23.892 48.2789 43.0336 47.6008 47.5553 49.0795L50.3743 48.7587C59.5891 47.7437 67.2171 47.7856 73.2565 48.8863C74.4796 49.1097 75.5465 49.8238 76.1907 50.8511L76.961 52.08C78.0718 53.8512 78.338 55.9993 77.6889 57.9723L76.8903 60.4003C76.5106 61.555 76.6626 62.8105 77.3075 63.8494L78.6216 65.9686C80.0132 68.2117 79.7693 71.0613 78.0142 73.0532L74.5545 76.9799C73.7694 77.8706 73.4025 79.0344 73.5396 80.1963L73.8879 83.1431C74.1639 85.4787 72.9947 87.7541 70.8997 88.9544L69.5459 89.7299C68.2471 90.4746 67.4376 91.8123 67.4039 93.2696L67.3625 95.0615C67.3071 97.4541 65.3349 99.3928 62.8571 99.4899C57.6949 99.6923 52.1077 99.4429 46.0943 98.7418C39.4278 97.9644 32.7717 96.6931 26.127 94.9281C24.1914 94.4146 22.8651 92.6961 22.9099 90.7586L23.7675 53.6606Z" fill="#E9B442" />
                                                    </g>
                                                    <g id="Group_2">
                                                        <path id="Vector_2" d="M23.8683 52.7849C24.2697 47.5081 33.6584 41.8268 37.4695 35.91C40.1131 31.8061 42.5346 27.7175 43.5357 24.9899C43.9773 23.7854 43.5242 22.6362 43.7457 22.2296C45.2284 19.5069 52.2658 21.0348 53.2988 28.7835C54.1386 35.0833 49.8533 40.8322 48.8413 43.7692C48.3535 45.1846 48.0645 47.4985 47.8834 49.6536C47.8834 49.6536 51.6087 55.9203 49.2606 60.3157C47.1159 64.3305 39.8028 68.0054 31.7772 64.7941C24.8546 62.0239 23.4669 58.0616 23.8683 52.7849Z" fill="#E9B442" />
                                                    </g>
                                                </g>
                                            </svg>

                                        </div>
                                        <div className="">
                                            <p className="text-center">Hassle Free</p>
                                        </div>
                                    </div>
                                    <div className="py-5 px-14 flex flex-col justify-center">
                                        <div className=" mx-auto">
                                            <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <g id="quick">
                                                    <g id="Group">
                                                        <g id="Group_2">
                                                            <path id="Vector" d="M100 0H0V100H100V0Z" fill="none" />
                                                        </g>
                                                        <g id="Group_3">
                                                            <path id="Vector_2" d="M63.9097 53.2808H5.85967M5.85967 53.2808L23.1674 34.1318M5.85967 53.2808L23.1674 72.4297" stroke="#E9B442" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
                                                        </g>
                                                        <g id="Group_4">
                                                            <path id="Vector_3" d="M32.2744 26.7278H90.3244M90.3244 26.7278L73.0167 45.8767M90.3244 26.7278L73.0167 7.57884" stroke="#E9B442" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
                                                        </g>
                                                    </g>
                                                </g>
                                            </svg>


                                        </div>
                                        <p className="text-center">Convenient & Quick</p>
                                    </div>
                                    <div className="py-5 px-14 flex flex-col justify-center">
                                        <div className="mx-auto">
                                            <svg width="111" height="88" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <g id="timer">
                                                    <mask id="mask0_1090_898" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
                                                        <g id="__lottie_element_54">
                                                            <path id="Vector" d="M100 0H0V100H100V0Z" fill="white" />
                                                        </g>
                                                    </mask>
                                                    <g mask="url(#mask0_1090_898)">
                                                        <g id="Group">
                                                            <g id="Group_2">
                                                                <g id="Group_3">
                                                                    <path id="Vector_2" d="M50.7814 1.8269C77.0805 1.8269 98.4334 23.1798 98.4334 49.4789C98.4334 75.778 77.0805 97.1309 50.7814 97.1309C24.4823 97.1309 3.12939 75.778 3.12939 49.4789C3.12939 23.1798 24.4823 1.8269 50.7814 1.8269Z" fill="#E9B442" />
                                                                </g>
                                                            </g>
                                                            <g id="Group_4">
                                                                <g id="Group_5">
                                                                    <path id="Vector_3" d="M54.9481 15.8517V49.1851C54.9481 51.4846 53.081 53.3517 50.7814 53.3517C48.4818 53.3517 46.6147 51.4846 46.6147 49.1851V15.8517C46.6147 13.5521 48.4818 11.6851 50.7814 11.6851C53.081 11.6851 54.9481 13.5521 54.9481 15.8517Z" fill="black" />
                                                                </g>
                                                            </g>
                                                            <g id="Group_6">
                                                                <g id="Group_7">
                                                                    <path id="Vector_4" d="M75.9834 53.3558L50.9858 53.7079C48.6865 53.7403 46.7933 51.8997 46.7609 49.6004C46.7285 47.301 48.5691 45.4078 50.8685 45.3754L75.866 45.0233C78.1653 44.9909 80.0585 46.8315 80.0909 49.1309C80.1233 51.4302 78.2827 53.3234 75.9834 53.3558Z" fill="black" />
                                                                </g>
                                                            </g>
                                                        </g>
                                                    </g>
                                                </g>
                                            </svg>
                                        </div>
                                        <p className="text-center">24*7 Access</p>
                                    </div>
                                    <div className="py-5 px-14 flex flex-col justify-center">
                                        <div className=" mx-auto"><svg width="111" height="88" viewBox="0 0 102 81" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <g id="Wallet">
                                                <g id="Group">
                                                    <g id="Group_2">
                                                        <path id="Vector" d="M95.2422 29.4665L44.241 64.2123L24.063 43.7613L75.0642 9.01538L95.2422 29.4665Z" fill="#96CD78" />
                                                        <path id="Vector_2" d="M95.2422 29.4665L44.241 64.2123L24.063 43.7613L75.0642 9.01538L95.2422 29.4665Z" stroke="#464646" stroke-linecap="round" stroke-linejoin="round" />
                                                    </g>
                                                    <g id="Group_3">
                                                        <path id="Vector_3" d="M85.5525 24.4305L79.091 17.8963C76.0244 19.9895 71.5123 19.6073 68.9932 17.0591L29.1938 44.1789L44.7456 59.9413L84.545 32.8214C82.0261 30.2914 82.486 26.5236 85.5525 24.4305Z" fill="#F6F8EA" />
                                                    </g>
                                                    <g id="Group_4">
                                                        <path id="Vector_4" d="M85.5525 24.4305L79.091 17.8963C76.0244 19.9895 71.5123 19.6073 68.9932 17.0591L29.1938 44.1789L44.7456 59.9413L84.545 32.8214C82.0261 30.2914 82.486 26.5236 85.5525 24.4305Z" stroke="#464646" stroke-linecap="round" stroke-linejoin="round" />
                                                    </g>
                                                    <g id="Group_5">
                                                        <path id="Vector_5" d="M74.5355 13.2864L90.089 29.0506L44.7284 59.9537L29.1748 44.1895L74.5355 13.2864Z" stroke="#464646" stroke-linecap="round" stroke-linejoin="round" />
                                                    </g>
                                                    <g id="Group_6">
                                                        <path id="Vector_6" d="M63.5612 27.6523C67.7107 27.6523 71.0743 30.4475 71.0743 33.8954C71.0743 37.3433 67.7107 40.1385 63.5612 40.1385C59.4118 40.1385 56.0479 37.3433 56.0479 33.8954C56.0479 30.4475 59.4118 27.6523 63.5612 27.6523Z" fill="#96CD78" />
                                                    </g>
                                                    <g id="Group_7">
                                                        <path id="Vector_7" d="M63.5612 27.6523C67.7107 27.6523 71.0743 30.4475 71.0743 33.8954C71.0743 37.3433 67.7107 40.1385 63.5612 40.1385C59.4118 40.1385 56.0479 37.3433 56.0479 33.8954C56.0479 30.4475 59.4118 27.6523 63.5612 27.6523Z" stroke="#464646" stroke-linecap="round" stroke-linejoin="round" />
                                                    </g>
                                                    <g id="Group_8">
                                                        <path id="Vector_8" d="M64.3933 27.3428C64.3933 24.1029 62.9257 21.1544 60.5383 18.8975L24.0464 43.7604L44.2418 64.2187L64.4152 50.4768V27.3428H64.3933Z" fill="#464646" />
                                                    </g>
                                                    <g id="Group_9">
                                                        <path id="Vector_9" d="M64.3933 27.3428C64.3933 24.1029 62.9257 21.1544 60.5383 18.8975L24.0464 43.7604L44.2418 64.2187L64.4152 50.4768V27.3428H64.3933Z" stroke="#464646" stroke-linecap="round" stroke-linejoin="round" />
                                                    </g>
                                                </g>
                                                <g id="Group_10">
                                                    <g id="Group_11">
                                                        <path id="Vector_10" d="M73.7217 12.5889L44.8212 61.8523L16.2124 50.2634L45.113 1L73.7217 12.5889Z" fill="#77B985" />
                                                        <path id="Vector_11" d="M73.7217 12.5889L44.8212 61.8523L16.2124 50.2634L45.113 1L73.7217 12.5889Z" stroke="#464646" stroke-linecap="round" stroke-linejoin="round" />
                                                    </g>
                                                    <g id="Group_12">
                                                        <path id="Vector_12" d="M62.4001 11.3621L53.2443 7.64917C51.5139 10.616 47.2207 11.8355 43.6504 10.3975L21.0894 48.8386L43.1466 57.7755L65.7074 19.3344C62.1371 17.8965 60.6478 14.3289 62.4001 11.3621Z" fill="#F6F8EA" />
                                                    </g>
                                                    <g id="Group_13">
                                                        <path id="Vector_13" d="M62.4001 11.3621L53.2443 7.64917C51.5139 10.616 47.2207 11.8355 43.6504 10.3975L21.0894 48.8386L43.1466 57.7755L65.7074 19.3344C62.1371 17.8965 60.6478 14.3289 62.4001 11.3621Z" stroke="#464646" stroke-linecap="round" stroke-linejoin="round" />
                                                    </g>
                                                    <g id="Group_14">
                                                        <path id="Vector_14" d="M46.797 5.04346L68.849 13.9764L43.1447 57.7917L21.0928 48.8587L46.797 5.04346Z" stroke="#464646" stroke-linecap="round" stroke-linejoin="round" />
                                                    </g>
                                                    <g id="Group_15">
                                                        <path id="Vector_15" d="M47.1551 21.3367C51.3044 21.3367 54.6682 24.1318 54.6682 27.5797C54.6682 31.0276 51.3044 33.8228 47.1551 33.8228C43.0057 33.8228 39.6421 31.0276 39.6421 27.5797C39.6421 24.1318 43.0057 21.3367 47.1551 21.3367Z" fill="#77B985" />
                                                    </g>
                                                    <g id="Group_16">
                                                        <path id="Vector_16" d="M47.1551 21.3367C51.3044 21.3367 54.6682 24.1318 54.6682 27.5797C54.6682 31.0276 51.3044 33.8228 47.1551 33.8228C43.0057 33.8228 39.6421 31.0276 39.6421 27.5797C39.6421 24.1318 43.0057 21.3367 47.1551 21.3367Z" stroke="#464646" stroke-linecap="round" stroke-linejoin="round" />
                                                    </g>
                                                </g>
                                                <g id="Group_17">
                                                    <g id="Group_18">
                                                        <path id="Vector_17" d="M1 69.2486V31.0257C1 25.001 6.89218 20.105 14.1424 20.105H65.8355C73.0857 20.105 78.9779 25.001 78.9779 31.0257V69.2486C78.9779 75.2731 73.0857 80.1693 65.8355 80.1693H14.1424C6.87014 80.1693 1 75.2914 1 69.2486Z" fill="#E9B442" />
                                                        <path id="Vector_18" d="M1 69.2486V31.0257C1 25.001 6.89218 20.105 14.1424 20.105H65.8355C73.0857 20.105 78.9779 25.001 78.9779 31.0257V69.2486C78.9779 75.2731 73.0857 80.1693 65.8355 80.1693H14.1424C6.87014 80.1693 1 75.2914 1 69.2486Z" fill="#E9B442" />
                                                    </g>
                                                    <g id="Group_19">
                                                        <path id="Vector_19" d="M3.65045 69.2486V31.0257C3.65045 25.001 9.54263 20.105 16.7929 20.105H14.1422C6.89202 20.105 1 25.001 1 31.0257V69.2486C1 75.2731 6.89202 80.1693 14.1422 80.1693H16.7929C9.54263 80.1693 3.65045 75.2914 3.65045 69.2486Z" fill="#E9B442" />
                                                    </g>
                                                    <g id="Group_20">
                                                        <path id="Vector_20" d="M78.9783 69.2486V31.0257C78.9783 25.001 73.5679 20.105 66.9091 20.105H64.0835C70.7423 20.105 76.1526 25.001 76.1526 31.0257V69.2486C76.1526 75.2731 70.7423 80.1693 64.0835 80.1693H66.9091C73.5679 80.1693 78.9783 75.2914 78.9783 69.2486Z" fill="#E9B442" />
                                                    </g>
                                                    <g id="Group_21">
                                                        <path id="Vector_21" d="M46.8887 56.5078V46.6791C46.8887 44.8771 48.6627 43.4028 50.8312 43.4028H75.0351C77.2035 43.4028 78.9777 44.8771 78.9777 46.6791V59.784H50.8312C48.6627 59.784 46.8887 58.3278 46.8887 56.5078Z" fill="#464646" />
                                                    </g>
                                                    <g id="Group_22">
                                                        <path id="Vector_22" d="M46.8887 56.5078V46.6791C46.8887 44.8771 48.6627 43.4028 50.8312 43.4028H75.0351C77.2035 43.4028 78.9777 44.8771 78.9777 46.6791V59.784H50.8312C48.6627 59.784 46.8887 58.3278 46.8887 56.5078Z" stroke="#464646" stroke-linecap="round" stroke-linejoin="round" />
                                                    </g>
                                                    <g id="Group_23">
                                                        <path id="Vector_23" d="M1 69.2486V31.0257C1 25.001 6.89218 20.105 14.1424 20.105H65.8355C73.0857 20.105 78.9779 25.001 78.9779 31.0257V69.2486C78.9779 75.2731 73.0857 80.1693 65.8355 80.1693H14.1424C6.87014 80.1693 1 75.2914 1 69.2486Z" stroke="#464646" stroke-linecap="round" stroke-linejoin="round" />
                                                    </g>
                                                    <g id="Group_24">
                                                        <path id="Vector_24" d="M14.4711 24.1094H65.5071C70.1071 24.1094 73.8307 27.2037 73.8307 31.0259V69.2488C73.8307 73.0711 70.1071 76.1654 65.5071 76.1654H14.4929C9.89316 76.1654 6.16953 73.0711 6.16953 69.2488V31.0259C6.14766 27.2037 9.87128 24.1094 14.4711 24.1094Z" stroke="#464646" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="18.59 13.28" />
                                                    </g>
                                                    <g id="Group_25">
                                                        <path id="Vector_25" d="M49.2983 55.0517V45.223C49.2983 43.421 51.0725 41.9468 53.241 41.9468H79.9637C82.1322 41.9468 83.9064 43.421 83.9064 45.223V55.0517C83.9064 56.8537 82.1322 58.328 79.9637 58.328H53.241C51.0725 58.328 49.2983 56.8718 49.2983 55.0517Z" fill="#C58633" />
                                                    </g>
                                                    <g id="Group_26">
                                                        <path id="Vector_26" d="M51.1159 55.0517V45.223C51.1159 43.421 52.8901 41.9468 55.0586 41.9468H53.2406C51.072 41.9468 49.2979 43.421 49.2979 45.223V55.0517C49.2979 56.8537 51.072 58.328 53.2406 58.328H55.0586C52.8901 58.328 51.1159 56.8718 51.1159 55.0517Z" fill="#C58633" />
                                                    </g>
                                                    <g id="Group_27">
                                                        <path id="Vector_27" d="M83.9068 55.0517V45.223C83.9068 43.421 82.1324 41.9468 79.9639 41.9468H78.4746C80.643 41.9468 82.4171 43.421 82.4171 45.223V55.0517C82.4171 56.8537 80.643 58.328 78.4746 58.328H79.9639C82.1324 58.328 83.9068 56.8718 83.9068 55.0517Z" fill="#C58633" />
                                                    </g>
                                                    <g id="Group_28">
                                                        <path id="Vector_28" d="M49.2983 55.0517V45.223C49.2983 43.421 51.0725 41.9468 53.241 41.9468H79.9637C82.1322 41.9468 83.9064 43.421 83.9064 45.223V55.0517C83.9064 56.8537 82.1322 58.328 79.9637 58.328H53.241C51.0725 58.328 49.2983 56.8718 49.2983 55.0517Z" stroke="#464646" stroke-linecap="round" stroke-linejoin="round" />
                                                    </g>
                                                    <g id="Group_29">
                                                        <path id="Vector_29" d="M65.113 50.6834C65.113 53.0155 62.8379 54.906 60.0315 54.906C57.2248 54.906 54.9497 53.0155 54.9497 50.6834C54.9497 48.3512 57.2248 46.4607 60.0315 46.4607C62.8379 46.4607 65.113 48.3512 65.113 50.6834Z" fill="#464646" />
                                                    </g>
                                                    <g id="Group_30">
                                                        <path id="Vector_30" d="M65.113 50.6834C65.113 53.0155 62.8379 54.906 60.0315 54.906C57.2248 54.906 54.9497 53.0155 54.9497 50.6834C54.9497 48.3512 57.2248 46.4607 60.0315 46.4607C62.8379 46.4607 65.113 48.3512 65.113 50.6834Z" stroke="#464646" stroke-linecap="round" stroke-linejoin="round" />
                                                    </g>
                                                    <g id="Group_31">
                                                        <path id="Vector_31" d="M51.9268 45.2227C51.9268 44.6221 52.5182 44.1306 53.241 44.1306H79.9638C80.6865 44.1306 81.278 44.6221 81.278 45.2227V55.0516C81.278 55.6523 80.6865 56.1436 79.9638 56.1436H53.241C52.5182 56.1436 51.9268 55.6523 51.9268 55.0516V45.2227Z" stroke="#464646" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="13.1 15.72" />
                                                    </g>
                                                    <g id="Group_32">
                                                        <path id="Vector_32" d="M66.4273 50.1372C66.4273 52.4692 64.152 54.3599 61.3455 54.3599C58.5388 54.3599 56.2637 52.4692 56.2637 50.1372C56.2637 47.8051 58.5388 45.9146 61.3455 45.9146C64.152 45.9146 66.4273 47.8051 66.4273 50.1372Z" fill="#8F6C5D" />
                                                    </g>
                                                    <g id="Group_33">
                                                        <path id="Vector_33" d="M66.4273 50.1372C66.4273 52.4692 64.152 54.3599 61.3455 54.3599C58.5388 54.3599 56.2637 52.4692 56.2637 50.1372C56.2637 47.8051 58.5388 45.9146 61.3455 45.9146C64.152 45.9146 66.4273 47.8051 66.4273 50.1372Z" stroke="#464646" stroke-linecap="round" stroke-linejoin="round" />
                                                    </g>
                                                    <g id="Group_34">
                                                        <path id="Vector_34" d="M63.9521 51.9209C63.1195 52.0665 62.5939 51.2475 62.2873 50.0462C62.0024 48.8267 61.9589 47.7346 62.6597 47.589C63.3388 47.4433 64.631 48.2624 65.0471 49.4637C65.4632 50.6832 64.7624 51.7753 63.9521 51.9209Z" fill="#FFFBED" />
                                                    </g>
                                                </g>
                                                <g id="Group_35">
                                                    <g id="Group_36">
                                                        <path id="Vector_35" d="M68.6621 78.8947V78.0029C68.6621 77.2747 69.385 76.6741 70.2611 76.6741H85.5938C86.4699 76.6741 87.1928 77.2747 87.1928 78.0029V78.8947C87.1928 79.6227 86.4699 80.2234 85.5938 80.2234H70.2611C69.385 80.2234 68.6621 79.6409 68.6621 78.8947Z" fill="#FCB740" />
                                                    </g>
                                                    <g id="Group_37">
                                                        <path id="Vector_36" d="M68.6621 78.385V78.8946C68.6621 78.1665 69.385 77.5659 70.2611 77.5659H85.5938C86.4699 77.5659 87.1929 78.1665 87.1929 78.8946V78.385C87.1929 77.657 86.4699 77.0562 85.5938 77.0562H70.2611C69.385 77.0562 68.6621 77.657 68.6621 78.385Z" fill="#FFF3C0" />
                                                    </g>
                                                    <g id="Group_38">
                                                        <path id="Vector_37" d="M68.6621 78.4941V77.9846C68.6621 78.7127 69.385 79.3133 70.2611 79.3133H85.5938C86.4699 79.3133 87.1928 78.7127 87.1928 77.9846V78.4941C87.1928 79.2222 86.4699 79.8228 85.5938 79.8228H70.2611C69.385 79.8228 68.6621 79.2403 68.6621 78.4941Z" fill="#F19E24" />
                                                    </g>
                                                    <g id="Group_39">
                                                        <path id="Vector_38" d="M68.6621 78.8947V78.0029C68.6621 77.2747 69.385 76.6741 70.2611 76.6741H85.5938C86.4699 76.6741 87.1928 77.2747 87.1928 78.0029V78.8947C87.1928 79.6227 86.4699 80.2234 85.5938 80.2234H70.2611C69.385 80.2234 68.6621 79.6409 68.6621 78.8947Z" stroke="#464646" stroke-linecap="round" stroke-linejoin="round" />
                                                    </g>
                                                </g>
                                                <g id="Group_40" opacity="0.1">
                                                    <g id="Group_41">
                                                        <path id="Vector_39" d="M66.0996 75.3637V74.4718C66.0996 73.7436 66.8225 73.1431 67.6986 73.1431H83.0313C83.9072 73.1431 84.6303 73.7436 84.6303 74.4718V75.3637C84.6303 76.0917 83.9072 76.6924 83.0313 76.6924H67.6986C66.8225 76.6924 66.1216 76.1099 66.0996 75.3637Z" fill="#FCB740" />
                                                    </g>
                                                    <g id="Group_42">
                                                        <path id="Vector_40" d="M66.0996 74.8541V75.3637C66.0996 74.6357 66.8226 74.035 67.6988 74.035H83.0314C83.9074 74.035 84.6304 74.6357 84.6304 75.3637V74.8541C84.6304 74.1261 83.9074 73.5254 83.0314 73.5254H67.6988C66.8226 73.5254 66.1216 74.1261 66.0996 74.8541Z" fill="#FFF3C0" />
                                                    </g>
                                                    <g id="Group_43">
                                                        <path id="Vector_41" d="M66.0996 74.9633V74.4536C66.0996 75.1818 66.8225 75.7823 67.6986 75.7823H83.0313C83.9072 75.7823 84.6303 75.1818 84.6303 74.4536V74.9633C84.6303 75.6913 83.9072 76.2921 83.0313 76.2921H67.6986C66.8225 76.2921 66.1216 75.7096 66.0996 74.9633Z" fill="#F19E24" />
                                                    </g>
                                                    <g id="Group_44">
                                                        <path id="Vector_42" d="M66.0996 75.3637V74.4718C66.0996 73.7436 66.8225 73.1431 67.6986 73.1431H83.0313C83.9072 73.1431 84.6303 73.7436 84.6303 74.4718V75.3637C84.6303 76.0917 83.9072 76.6924 83.0313 76.6924H67.6986C66.8225 76.6924 66.1216 76.1099 66.0996 75.3637Z" stroke="#464646" stroke-linecap="round" stroke-linejoin="round" />
                                                    </g>
                                                </g>
                                                <g id="Group_45">
                                                    <g id="Group_46">
                                                        <path id="Vector_43" d="M68.6621 71.8053V70.9677C68.6621 70.2837 69.385 69.7195 70.2611 69.7195H85.5938C86.4699 69.7195 87.1928 70.2837 87.1928 70.9677V71.8053C87.1928 72.4892 86.4699 73.0534 85.5938 73.0534H70.2611C69.385 73.0534 68.6621 72.5063 68.6621 71.8053Z" fill="#FCB740" />
                                                    </g>
                                                    <g id="Group_47">
                                                        <path id="Vector_44" d="M68.6621 71.344V71.8227C68.6621 71.1387 69.385 70.5747 70.2611 70.5747H85.5938C86.4699 70.5747 87.1929 71.1387 87.1929 71.8227V71.344C87.1929 70.6602 86.4699 70.0959 85.5938 70.0959H70.2611C69.385 70.0959 68.6621 70.6431 68.6621 71.344Z" fill="#FFF3C0" />
                                                    </g>
                                                    <g id="Group_48">
                                                        <path id="Vector_45" d="M68.6621 71.4464V70.9678C68.6621 71.6518 69.385 72.2157 70.2611 72.2157H85.5938C86.4699 72.2157 87.1928 71.6518 87.1928 70.9678V71.4464C87.1928 72.1302 86.4699 72.6944 85.5938 72.6944H70.2611C69.385 72.6944 68.6621 72.1302 68.6621 71.4464Z" fill="#F19E24" />
                                                    </g>
                                                    <g id="Group_49">
                                                        <path id="Vector_46" d="M68.6621 71.8053V70.9677C68.6621 70.2837 69.385 69.7195 70.2611 69.7195H85.5938C86.4699 69.7195 87.1928 70.2837 87.1928 70.9677V71.8053C87.1928 72.4892 86.4699 73.0534 85.5938 73.0534H70.2611C69.385 73.0534 68.6621 72.5063 68.6621 71.8053Z" stroke="#464646" stroke-linecap="round" stroke-linejoin="round" />
                                                    </g>
                                                </g>
                                                <g id="Group_50">
                                                    <g id="Group_51">
                                                        <path id="Vector_47" d="M85.9081 69.416L86.6086 68.7621C87.2097 68.2068 88.2174 68.1702 88.862 68.6531L100.268 77.1605C100.936 77.6599 100.98 78.4972 100.399 79.0328L99.6984 79.6867C99.0971 80.2418 98.0894 80.2787 97.445 79.7956L86.0392 71.2886C85.3926 70.7874 85.3506 69.9681 85.9081 69.416Z" fill="#FCB740" />
                                                    </g>
                                                    <g id="Group_52">
                                                        <path id="Vector_48" d="M86.3296 69.0383L85.9078 69.4161C86.5089 68.8609 87.5164 68.824 88.161 69.3071L99.5668 77.8142C100.235 78.3138 100.279 79.151 99.6981 79.6866L100.12 79.3088C100.699 78.755 100.633 77.9194 99.9888 77.4364L88.583 68.9292C87.9384 68.4462 86.9309 68.483 86.3296 69.0383Z" fill="#FFF3C0" />
                                                    </g>
                                                    <g id="Group_53">
                                                        <path id="Vector_49" d="M86.2286 69.119L86.6504 68.7411C86.0713 69.2948 86.1371 70.1304 86.7816 70.6135L98.1875 79.1206C98.8539 79.6021 99.8593 79.5471 100.441 79.0117L100.019 79.3894C99.4176 79.9447 98.4099 79.9815 97.7655 79.4985L86.3597 70.9913C85.715 70.5082 85.6711 69.6711 86.2286 69.119Z" fill="#F19E24" />
                                                    </g>
                                                    <g id="Group_54">
                                                        <path id="Vector_50" d="M85.9081 69.416L86.6086 68.7621C87.2097 68.2068 88.2174 68.1702 88.862 68.6531L100.268 77.1605C100.936 77.6599 100.98 78.4972 100.399 79.0328L99.6984 79.6867C99.0971 80.2418 98.0894 80.2787 97.445 79.7956L86.0392 71.2886C85.3926 70.7874 85.3506 69.9681 85.9081 69.416Z" stroke="#464646" stroke-linecap="round" stroke-linejoin="round" />
                                                    </g>
                                                </g>
                                            </g>
                                        </svg>
                                        </div>
                                        <p className="text-center">Affordable & Relevant</p>
                                    </div>
                                    <div className="py-5 px-14 flex flex-col justify-center">
                                        <div className=" mx-auto">
                                            <svg width="111" height="88" viewBox="0 0 75 102" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <g id="Group">
                                                    <g id="Group_2" opacity="0.8">
                                                        <g id="Group_3">
                                                            <path id="Vector" d="M45.8938 24.5019C48.4633 22.1163 50.0183 19.0094 50.0183 15.6105C50.0183 8.09379 42.4133 2 33.0326 2C23.6518 2 16.0469 8.09379 16.0469 15.6105C16.0469 19.1628 17.7454 22.3972 20.5265 24.8211" stroke="#E9B442" stroke-width="3.96313" stroke-linecap="round" />
                                                        </g>
                                                    </g>
                                                    <g id="Group_4">
                                                        <g id="Group_5">
                                                            <path id="Vector_2" d="M64.1561 54.6208C62.1536 54.6191 60.1898 54.9199 58.4858 55.7628C55.955 51.4174 49.507 49.4774 44.0845 51.5052C44.0623 51.5135 44.0396 51.2333 44.0174 51.2416L43.6568 41.2109C43.6568 36.412 39.1624 32.5217 33.1735 32.5217C27.1846 32.5217 22.6386 36.412 22.6386 41.2109L22.3296 67.597L20.1342 64.7426C17.1398 60.5867 10.6104 59.2037 5.42392 61.6031C0.282882 63.9815 -1.51617 69.2297 1.38793 73.3786C14.2399 94.2006 21.9134 102 41.1252 102C59.9389 101.983 74.9788 90.3029 75 75.2277V63.3099C74.9933 58.5131 70.1424 54.6261 64.1561 54.6208ZM68.8035 75.2277C68.7859 87.5617 56.5179 97.0205 41.1252 97.0346C33.3104 97.0346 27.8698 95.3419 22.9328 91.3747C18.0923 87.4853 13.751 82.6863 6.93794 71.1682C6.90179 71.1078 6.86306 71.0482 6.82124 70.9903C5.53753 69.209 6.29918 66.9316 8.52218 65.903C10.7452 64.8748 13.1238 65.7327 14.407 67.514L22.7448 78.1034C23.6004 79.2905 25.495 79.6976 26.977 79.012C27.9354 78.5684 28.5261 77.7488 28.5261 76.8621L28.8352 41.2109C28.8352 39.154 30.6066 37.4869 33.1735 37.4869C35.7404 37.4869 37.4603 39.154 37.4603 41.2109L37.8209 60.332C37.8209 61.7033 39.2079 62.8146 40.9192 62.8146C42.6304 62.8146 44.0174 61.9922 44.0174 60.621V59.3797C44.0174 57.3228 46.0979 55.6557 48.6648 55.6557C51.2317 55.6557 53.3122 57.0133 53.3122 59.0701L53.3379 62.5464C53.3379 63.9176 54.7249 65.0083 56.4362 65.0083C58.1474 65.0083 59.3403 63.8577 59.5344 62.5257C59.6732 60.7546 61.5892 59.586 64.1561 59.586C66.723 59.586 68.8035 61.253 68.8035 63.3099V75.2277Z" fill="#E9B442" />
                                                        </g>
                                                    </g>
                                                </g>
                                            </svg>

                                        </div>
                                        <p className="text-center">No human-to-human
                                            contact</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="absolute -top-52 left-60 rounded-full border-t border-solid bg-white opacity-25 w-80 h-80 py-5" />
                    <div className="absolute -bottom-28 -left-20 rounded-full border-t border-solid bg-white opacity-25 w-96 h-96 py-5" />
                    <div className="absolute overflow-hidden bottom-60 -right-32 rounded-full border-t border-solid bg-white opacity-25 w-96 h-96 py-5" />

                    <div class="w-16 h-8 rounded-full border-t border-solid border-gray-500"></div>

                </div>
            </section>
            {/* Management Capability End --------------------------------------------------------------------------------------- */}

            <section className="white text-gray-800 ">
                <div className="bg-white  relative z-10 overflow-hidden border border-indigo-300 lg:m-20 h-fit">
                    <div className="relative z-20 bg-white rounded-br-[60rem] py-5 ">
                        <h1 className="text-center px-10 text-black  text-[40px] font-extrabold flex justify-center leading-[48px] text-3xl ">How It Works</h1>
                        <div className="flex justify-center mt-5 flex-col lg:flex-row">
                            <div className=" ">
                                <div className="flex justify-center">
                                    <p className="text-center px-7 py-1 border border-gray-300">PAY</p>
                                </div>
                                <div className="relative flex justify-center">
                                    <div className="w-[180px] h-[180px] top-20 left-10 z-10 absolute opacity-20 bg-indigo-300 rounded-full" />
                                    <div className="w-[180px] h-[180px] top-20 right-40 lg:left-36 z-10 absolute opacity-20 bg-indigo-300 rounded-full" />
                                    <PaySvg style={{ fontSize: 400 }} className="z-20 relative" />
                                </div>
                            </div>
                            <div className="me-12">
                                <div className="flex justify-center ">
                                    <p className="text-center px-7 py-1 border border-gray-300">SELECT</p>
                                </div>
                                <div className="relative flex justify-center">
                                    <div className="w-[180px] h-[180px] top-20 left-10 z-10 absolute opacity-20 bg-indigo-300 rounded-full" />
                                    <div className="w-[180px] h-[180px] top-20 right-40 lg:left-36 z-10 absolute opacity-20 bg-indigo-300 rounded-full" />
                                    <SelectSvg style={{ fontSize: 400 }} className="z-20 relative" />
                                </div>
                            </div>
                            <div className="">
                                <div className="flex justify-center pb-10">
                                    <p className="text-center px-7 py-1 border border-gray-300">GRAP</p>
                                </div>
                                <div className="relative flex justify-center">
                                    <div className="w-[180px] h-[180px] top-20 left-10 z-10 absolute opacity-20 bg-indigo-300 rounded-full" />
                                    <div className="w-[180px] h-[180px] top-20 right-10 z-10 absolute opacity-20 bg-indigo-300 rounded-full" />
                                    <div className="relative">
                                        <div className="w-[180px] h-[180px] top-10 left-5 z-10 absolute opacity-20 bg-indigo-300 rounded-full" />
                                        <div className="w-[180px] h-[180px] top-10 right-40 lg:left-36 z-10 absolute opacity-20 bg-indigo-300 rounded-full" />
                                        <GrapSvg style={{ fontSize: 300 }} className="z-20 relative" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col lg:w-3/4  justify-center pt-20">
                            <div className="flex justify-center border border-gray-600 mx-auto">
                                <p className="text-2xl px-5 py-2">Multiple Payment Option</p>
                            </div>
                            <div className="justify-center py-10 grid grid-cols-2 lg:grid-cols-5">
                                <div className="  grid  content-between px-5">
                                    <Image src={CashImg} alt="Cash " className=" mx-auto py-8 flex justify-center " />
                                    <p className="text-center">
                                        Cash
                                    </p>
                                </div>
                                <div className="  grid  content-between  px-5">
                                    <Image src={UPIWalletImg} alt="Cash" className=" mx-auto flex justify-center " />
                                    <p className="text-center">
                                        UPI/E-Wallets
                                        (GPay,Paytm,etc)
                                    </p>
                                </div>
                                <div className="  grid  content-between px-5">
                                    <Image src={creditCardImg} alt="Cash" className=" mx-auto flex justify-center " />
                                    <p className="text-center">
                                        Credit/Debit/
                                        Meal Cards
                                    </p>
                                </div>
                                <div className="  grid  content-between px-5">
                                    <Image src={LeonidowalletImg} alt="Cash" className=" mx-auto flex justify-center " />
                                    <p className="text-center py-2">
                                        Leonido
                                        Wallet
                                    </p>
                                </div>
                                <div className="  grid  content-between px-5">
                                    <Image src={CardImg} alt="Cash " className=" mx-auto flex justify-center " />
                                    <p className="text-center">
                                        RFID Card
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="absolute -bottom-28 z-50 -left-60 rounded-full border-t border-solid bg-indigo-300 opacity-25 w-96 h-96 py-5" />
                        <div className="absolute -top-52 z-50 left-30 rounded-full border-t border-solid bg-indigo-300 opacity-25 w-80 h-80 py-5" />
                    </div>
                    <div className="absolute hidden  bottom-0 right-0  bg-indigo-300 h-[50rem] w-[70rem] lg:grid  content-end">
                        <div className=" flex justify-end flex-row ">
                            <div className=" flex flex-row  mt-auto pb-10 ms-10">
                                <p className="text-md font-medium">Contactless<br />
                                    Experience<br />
                                    QR Code<br />
                                    Mobile App<br />
                                    Web App</p>
                                <div className=" flex flex-col  my-auto animate-bounce">
                                    <PassingArrowSvg style={{ fontSize: 30 }} />
                                </div>
                            </div>
                            <QRScanSvg style={{ fontSize: 230 }} />
                        </div>
                    </div>

                </div>
            </section>


            {/* Slide Section --------------------------------------------- */}
            <section className="bg-gray-200 text-gray-800">
                <div className=" container flex mx-auto px-10  py-10 flex-col">
                    <div className="flex flex-col">
                        <p className="text-lg font-sans text-black font-semibold ">Join the  companies growing with us</p>
                        <div className="2px bg-orange-400 h-2 w-28 rounded-sm my-1"></div>
                    </div>
                    <div className="flex flex-rowjustify-center  lg:gap-24  py-10 ">
                        <div className="my-auto">
                            <Image loading="lazy" src={itc} alt="amul" width={100} height={100} />
                        </div>
                        <div className="my-auto">
                            <Image loading="lazy" src={britannia} alt="britannia" width={100} height={100} />
                        </div>
                        <div className="my-auto">
                            <Image loading="lazy" src={NestleImg} alt="NestleImg" width={70} height={70} />

                        </div>
                        <div className="my-auto">
                            <Image loading="lazy" src={redbull} alt="cadbbury" />

                        </div>
                        <div className="my-auto">
                            <Image loading="lazy" src={cocacola} alt="DltImg" />

                        </div>
                        <div className="my-auto">
                            <Image loading="lazy" src={cadbbury} alt="FossilImg" width={100} height={100} />

                        </div>
                        <div className="my-auto">
                            <Image loading="lazy" src={amul} alt="PanasonicImg" width={150} height={100} />

                        </div>
                    </div>
                </div>
            </section>
            {/* Slide Section --------------------------------------------- */}

            {/* Footer Section start----------------------------------------------------------------------- */}
            <section>
                <Footer />
            </section>
            {/* Footer Section End----------------------------------------------------------------------- */}
        </>
    )
}
