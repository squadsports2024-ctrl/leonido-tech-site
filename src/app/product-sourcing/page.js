'use client'
import { useEffect, useState } from "react";

import BannerOne from "../assets/img/product-sourcing/BannerOne.png";
import BannerTwo from "../assets/img/product-sourcing/BannerTwo.png";
import SignUpImg from "../assets/img/product-sourcing/SignUpBgImage.png";


import OnlineStore from "../assets/img/product-sourcing/OnlineStore.png";
import OnlineOrder from "../assets/img/product-sourcing/OnlineOrder.png";
import OlineCheckout from "../assets/img/product-sourcing/OlineCheckout.png";
import PaymentIntegration from "../assets/img/product-sourcing/PaymentIntegration.png";
import LeondioReatilPos from "../assets/img/product-sourcing/LeondioReatilPos.png";
import LeondioRestaurant from "../assets/img/product-sourcing/LeondioRestaurant.png";
import LeonidoAppointment from "../assets/img/product-sourcing/LeonidoAppointment.png";
import LeonidoPointOfSale from "../assets/img/product-sourcing/LeonidoPointOfSale.png";
import OnlinePayment from "../assets/img/product-sourcing/OnlinePayment.png";
import InPersonPayment from "../assets/img/product-sourcing/InPersonPayment.png";
import RemotePayment from "../assets/img/product-sourcing/RemotePayment.png";
import PhonePayment from "../assets/img/product-sourcing/PhonePayment.png";

import Search from "../assets/img/product-sourcing/Search.png";
import Identity from "../assets/img/product-sourcing/Identity.png";
import PaywhithConfi from "../assets/img/product-sourcing/PaywhithConfi.png";
import fullWith from "../assets/img/product-sourcing/fullWith.png";
import manageWithEase from "../assets/img/product-sourcing/manageWithEase.png";



import pushImg from "../assets/img/Vending-machine/PushImgTwo.png";

import CashImg from "../assets/img/Vending-machine/Cash.png";
import UPIWalletImg from "../assets/img/Vending-machine/UPI Wallet.png";
import creditCardImg from "../assets/img/Vending-machine/creditCard.png";
import LeonidowalletImg from "../assets/img/Vending-machine/Leonido wallet.png";
import CardImg from "../assets/img/Vending-machine/Card.png";


// scroll Img
import amul from '../assets/img/Vending-machine/AddImg/amul.png';
import britannia from '../assets/img/Vending-machine/AddImg/britannia.png';
import cadbbury from '../assets/img/Vending-machine/AddImg/cadbbury.png';
import cocacola from '../assets/img/Vending-machine/AddImg/cocacola.png';
import itc from '../assets/img/Vending-machine/AddImg/itc.png';
import redbull from '../assets/img/Vending-machine/AddImg/redbull.png';
import NestleImg from '../assets/img/scrollImg/Nestle.png';
import Image from "next/image";
import Footer from "../components/footer";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { DataSvg, GrapSvg, InternetSvg, PassingArrowSvg, PaySvg, PersonSvg, QRScanSvg, RightArrowSvg, SearchingSvg, SelectSvg, VerifySvg } from "../assets/svg";


export default function ProductSourcing() {

    useEffect(() => {
        AOS.init({
            duration: 800,
            once: true,
        })
    }, []);

    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedImageTwo, setSelectedImageTwo] = useState(7);
    const [selectedImageThree, setSelectedImageThree] = useState(8);
    const [selectedImageFour, setSelectedImageFour] = useState(12);

    const handleButtonClick = (imageIndex) => {
        setSelectedImage(imageIndex);
    };
    const handleButtonClickTwo = (imageIndex) => {
        setSelectedImageTwo(imageIndex);
    };
    const handleButtonClickThree = (imageIndex) => {
        setSelectedImageThree(imageIndex);
    };
    const handleButtonClickFour = (imageIndex) => {
        setSelectedImageFour(imageIndex);
    };


    const images = [
        OnlineStore, //0
        OnlineOrder, //1
        OlineCheckout, //2
        PaymentIntegration, //3
        LeondioReatilPos, //4
        LeondioRestaurant, //5
        LeonidoAppointment, //6
        LeonidoPointOfSale, //7
        OnlinePayment, //8
        InPersonPayment, //9
        RemotePayment, //10
        PhonePayment, //11

        Search, //12
        Identity, //13
        PaywhithConfi, //14
        fullWith, //15
        manageWithEase //16
    ];

    return (
        <>

            {/* // -hero start----------------------------------------------------------------------------- */}
            <section className="bg-white relative text-gray-800 pt-20 lg:pt-10  overflow-hidden scroll-smooth">
                <div className="text-black mx-auto relative">
                    <div className="flex relative w-full ">
                        <div className="flex relative  z-10">
                            <Image
                                loading="lazy"
                                alt={`BannerTwo`}
                                src={BannerTwo}
                                className="object-cover w-full h-full blur-[0.5px]"
                            />
                            <div className="absolute inset-0 bg-gray-900  opacity-40 border border-white lg:w-[200rem]"></div>
                            <div className="text-white absolute inset-0 flex items-center justify-center flex-col ">
                                <h1 className="lg:text-4xl text-xl font-bold">Powering all the ways you
                                    do business</h1>
                                <p className="lg:text-xl text-md font-bold  lg:w-2/3 py-5 px-5">Work smarter, automate for efficiency, and open up
                                    <br />new revenue streams on the software and hardware
                                    platform millions of businesses trust.</p>
                            </div>
                        </div>
                        <div className="absolute right-0 hidden lg:flex ">
                            <Image
                                loading="lazy"
                                alt={`BannerOne`}
                                src={BannerOne}
                                className="object-cover w-full h-full"
                            />
                            {/* <div className="absolute inset-0 bg-gray-900 opacity-50"></div> */}
                            <div className="text-white absolute inset-0 flex items-center justify-center flex-col z-20">
                                <h1 className="text-4xl font-bold">The leading B2B ecommerce<br />
                                    platform for global trade</h1>

                            </div>
                        </div>

                    </div>
                </div>

            </section>
            {/* // -hero End----------------------------------------------------------------------------- */}


            {/* All order Procsse Section start -------------------------------------------------------------------------------- */}
            <section className="bg-white text-gray-800 mb-10 overflow-hidden scroll-smooth">
                <div data-aos="fade-left"
                    data-aos-offset="100"
                    data-aos-duration="600" className="container py-5 mx-auto flex flex-col">
                    <div className="w-full flex flex-col lg:flex-col py-20">
                        <div className="flex flex-col me-auto ">
                            <h1 className="lg:text-3xl text-md font-bold font-[nunito]">Sell anything online</h1>
                            <div className="border-b-8 border-orange-400 w-1/2 rounded-md py-2" />
                        </div>

                        <div className="w-full flex flex-col lg:flex-row">
                            <div className="flex flex-col lg:w-2/5 relative">
                                <div className="flex flex-col p-5 mt-10 bg-indigo-50 rounded-md cursor-pointer relative" onClick={() => handleButtonClick(0)}>
                                    <div className="flex justify-between bg-indigo-50 z-20">
                                        <h1 className={`text-2xl font-medium ${selectedImage === 0 ? 'text-indigo-600' : 'text-balck'}`}>Online Store</h1>
                                        <RightArrowSvg style={{ fontSize: 30 }} className="text-black" />
                                    </div>
                                    <p className={`transition duration-700 ease-in-out  font-medium text-gray-600 relative z-10 ${selectedImage === 0 ? ' -translate-y-0 pt-5' : 'opacity-0 -translate-y-10 h-0'}`}>
                                        Grow your business online with a customizable site and give your customers the flexibility to buy now and pay later using Afterpay
                                    </p>
                                </div>
                                <div className="flex flex-col p-5 mt-10 bg-indigo-50 rounded-md cursor-pointer relative" onClick={() => handleButtonClick(1)}>
                                    <div className="flex justify-between bg-indigo-50 z-20">
                                        <h1 className={`text-2xl font-medium ${selectedImage === 1 ? 'text-indigo-600' : 'text-balck'}`}>Online  Ordering</h1>
                                        <RightArrowSvg style={{ fontSize: 30 }} className="text-black" />
                                    </div>
                                    <p className={`transition duration-700 ease-in-out  font-medium text-gray-600 relative z-10 ${selectedImage === 1 ? ' -translate-y-0 pt-5' : 'opacity-0 -translate-y-10 h-0'}`}>
                                        Grow your business online with a customizable site and
                                        give your customers the flexibility to buy now and pay
                                        later using Afterpay
                                    </p>
                                </div>
                                <div className="flex flex-col p-5 mt-10 bg-indigo-50 rounded-md cursor-pointer relative" onClick={() => handleButtonClick(2)}>
                                    <div className="flex justify-between bg-indigo-50 z-20">
                                        <h1 className={`text-2xl font-medium ${selectedImage === 2 ? 'text-indigo-600' : 'text-balck'}`}>Online Checkout</h1>
                                        <RightArrowSvg style={{ fontSize: 30 }} className="text-black" />
                                    </div>
                                    <p className={`transition duration-700 ease-in-out  font-medium text-gray-600 relative z-10 ${selectedImage === 2 ? ' -translate-y-0 pt-5' : 'opacity-0 -translate-y-10 h-0'}`}>
                                        Use payment links, buy buttons, and QR codes to accept
                                        payment almost anywhere
                                    </p>
                                </div>
                                <div className="flex flex-col p-5 mt-10 bg-indigo-50 rounded-md cursor-pointer relative" onClick={() => handleButtonClick(3)}>
                                    <div className="flex justify-between bg-indigo-50 z-20">
                                        <h1 className={`text-2xl font-medium ${selectedImage === 3 ? 'text-indigo-600' : 'text-balck'}`}>Payment Integration</h1>
                                        <RightArrowSvg style={{ fontSize: 30 }} className="text-black" />
                                    </div>
                                    <p className={`transition duration-700 ease-in-out  font-medium text-gray-600 relative z-10 ${selectedImage === 3 ? ' -translate-y-0 pt-5' : 'opacity-0 -translate-y-10 h-0'}`}>
                                        Add secure Leonido Payments to your existing website
                                    </p>
                                </div>

                            </div>
                            <div className="w-3/5 justify-center hidden lg:flex overflow-hidden">
                                <Image loading="lazy" src={images[selectedImage]} width={650} alt={`Image ${selectedImage + 1}`}
                                    className="rounded-md object-cover bg-cover image-transition"
                                />
                            </div>
                        </div>

                    </div>
                </div>

                <div data-aos="fade-right"
                    data-aos-offset="100"
                    data-aos-duration="600" className="container py-5 mx-auto flex flex-col">
                    <div className="w-full flex flex-col lg:flex-col">
                        <div className="flex flex-col lg:justify-end lg:pe-60 lg:ms-auto">
                            <h1 className="lg:text-3xl text-md font-bold font-[nunito]">Point-of-sale solutions to fit<br />
                                your business</h1>
                            <div className="border-b-8 border-orange-400 w-1/2 rounded-md py-2" />
                        </div>

                        <div className="w-full flex lg:flex-row my-10">
                            <div className=" lg:w-2/5 lg:flex hidden justify-center overflow-hidden">
                                <Image loading="lazy" width={550} src={images[selectedImageTwo]} alt={`Image ${selectedImageTwo + 1}`}
                                    className="rounded-md object-cover bg-cover "
                                />
                            </div>
                            <div className=" flex-col lg:w-3/5 relative lg:px-40">
                                <div className="flex flex-col p-5 mt-10 bg-indigo-50 rounded-md cursor-pointer relative" onClick={() => handleButtonClickTwo(7)}>
                                    <div className="flex justify-between bg-indigo-50 z-20">
                                        <h1 className={`text-2xl font-medium ${selectedImageTwo === 7 ? 'text-indigo-600' : 'text-balck'}`}>Leonido Point of Sale</h1>
                                        <RightArrowSvg style={{ fontSize: 30 }} className="text-black" />
                                    </div>
                                    <p className={`transition duration-700 ease-in-out  font-medium text-gray-600 relative z-10 ${selectedImageTwo === 7 ? ' -translate-y-0 pt-5' : 'opacity-0 -translate-y-10 h-0'}`}>
                                        Sell in person, manage teams, and more with our flexible
                                        point of sale, designed for any business
                                    </p>
                                </div>
                                <div className="flex flex-col p-5 mt-10 bg-indigo-50 rounded-md cursor-pointer relative" onClick={() => handleButtonClickTwo(5)}>
                                    <div className="flex justify-between bg-indigo-50 z-20">
                                        <h1 className={`text-2xl font-medium ${selectedImageTwo === 5 ? 'text-indigo-600' : 'text-balck'}`}>Leonido Restaurants
                                            POS</h1>
                                        <RightArrowSvg style={{ fontSize: 30 }} className="text-black" />
                                    </div>
                                    <p className={`transition duration-700 ease-in-out  font-medium text-gray-600 relative z-10 ${selectedImageTwo === 5 ? ' -translate-y-0 pt-5' : 'opacity-0 -translate-y-10 h-0'}`}>
                                        A POS with built-in floor plans and ordering features to speed
                                        up your operations
                                    </p>
                                </div>
                                <div className="flex flex-col p-5 mt-10 bg-indigo-50 rounded-md cursor-pointer relative" onClick={() => handleButtonClickTwo(4)}>
                                    <div className="flex justify-between bg-indigo-50 z-20">
                                        <h1 className={`text-2xl font-medium ${selectedImageTwo === 4 ? 'text-indigo-600' : 'text-balck'}`}>Leonido Retail POS</h1>
                                        <RightArrowSvg style={{ fontSize: 30 }} className="text-black" />
                                    </div>
                                    <p className={`transition duration-700 ease-in-out  font-medium text-gray-600 relative z-10 ${selectedImageTwo === 4 ? ' -translate-y-0 pt-5' : 'opacity-0 -translate-y-10 h-0'}`}>
                                        A POS system made for all types of retail businesses. Access
                                        advanced inventory management, reporting, and payment
                                        tools to help you sell online, in-store, and on social media
                                    </p>
                                </div>
                                <div className="flex flex-col p-5 mt-10 bg-indigo-50 rounded-md cursor-pointer relative" onClick={() => handleButtonClickTwo(6)}>
                                    <div className="flex justify-between bg-indigo-50 z-20">
                                        <h1 className={`text-2xl font-medium ${selectedImageTwo === 6 ? 'text-indigo-600' : 'text-balck'}`}>Leonido Appointments</h1>
                                        <RightArrowSvg style={{ fontSize: 30 }} className="text-black" />
                                    </div>
                                    <p className={`transition duration-700 ease-in-out  font-medium text-gray-600 relative z-10 ${selectedImageTwo === 6 ? ' -translate-y-0 pt-5' : 'opacity-0 -translate-y-10 h-0'}`}>
                                        A POS system with built-in features to manage bookings,
                                        payments, clients, and staff members
                                    </p>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>

                <div data-aos="fade-left"
                    data-aos-offset="100"
                    data-aos-duration="600" className="container py-5 mx-auto flex flex-col">
                    <div className="w-full flex flex-col lg:flex-col py-20">
                        <div className="flex flex-col me-auto ">
                            <h1 className="lg:text-3xl text-md font-bold font-[nunito]">Process payments everywhere andevery<br />
                                way your customers want</h1>
                            <div className="border-b-8 border-orange-400 w-1/2 rounded-md py-2" />
                        </div>

                        <div className="w-full flex flex-row">
                            <div className="flex flex-col lg:w-2/5 w-full relative">
                                <div className="flex flex-col p-5 mt-10 bg-indigo-50 rounded-md cursor-pointer relative" onClick={() => handleButtonClickThree(8)}>
                                    <div className="flex justify-between bg-indigo-50 z-20">
                                        <h1 className={`text-2xl font-medium ${selectedImageThree === 8 ? 'text-indigo-600' : 'text-balck'}`}>Online Payments</h1>
                                        <RightArrowSvg style={{ fontSize: 30 }} className="text-black" />
                                    </div>
                                    <p className={`transition duration-700 ease-in-out  font-medium text-gray-600 relative z-10 ${selectedImageThree === 8 ? ' -translate-y-0 pt-5' : 'opacity-0 -translate-y-10 h-0'}`}>
                                        Set up a free online ordering site, sell on social, or integrate
                                        online payments into your existing website
                                    </p>
                                </div>
                                <div className="flex flex-col p-5 mt-10 bg-indigo-50 rounded-md cursor-pointer relative" onClick={() => handleButtonClickThree(9)}>
                                    <div className="flex justify-between bg-indigo-50 z-20">
                                        <h1 className={`text-2xl font-medium ${selectedImageThree === 9 ? 'text-indigo-600' : 'text-balck'}`}>In Person Payments</h1>
                                        <RightArrowSvg style={{ fontSize: 30 }} className="text-black" />
                                    </div>
                                    <p className={`transition duration-700 ease-in-out  font-medium text-gray-600 relative z-10 ${selectedImageThree === 9 ? ' -translate-y-0 pt-5' : 'opacity-0 -translate-y-10 h-0'}`}>
                                        Take payments in person at your counter or on the go
                                    </p>
                                </div>
                                <div className="flex flex-col p-5 mt-10 bg-indigo-50 rounded-md cursor-pointer relative" onClick={() => handleButtonClickThree(10)}>
                                    <div className="flex justify-between bg-indigo-50 z-20">
                                        <h1 className={`text-2xl font-medium ${selectedImageThree === 10 ? 'text-indigo-600' : 'text-balck'}`}>Remote Payments</h1>
                                        <RightArrowSvg style={{ fontSize: 30 }} className="text-black" />
                                    </div>
                                    <p className={`transition duration-700 ease-in-out  font-medium text-gray-600 relative z-10 ${selectedImageThree === 10 ? ' -translate-y-0 pt-5' : 'opacity-0 -translate-y-10 h-0'}`}>
                                        Create and send digital invoices or sell by text and get paid
                                        anytime. Let customers pay online, by credit card, ACH bank
                                        transfer, and more
                                    </p>
                                </div>
                                <div className="flex flex-col p-5 mt-10 bg-indigo-50 rounded-md cursor-pointer relative" onClick={() => handleButtonClickThree(11)}>
                                    <div className="flex justify-between bg-indigo-50 z-20">
                                        <h1 className={`text-2xl font-medium ${selectedImageThree === 11 ? 'text-indigo-600' : 'text-balck'}`}>Phone Payments</h1>
                                        <RightArrowSvg style={{ fontSize: 30 }} className="text-black" />
                                    </div>
                                    <p className={`transition duration-700 ease-in-out  font-medium text-gray-600 relative z-10 ${selectedImageThree === 11 ? ' -translate-y-0 pt-5' : 'opacity-0 -translate-y-10 h-0'}`}>
                                        Use Leonido Virtual Terminal to sell by phone and key in
                                        payments on your computer
                                    </p>
                                </div>

                            </div>
                            <div className="w-3/5 hidden lg:flex justify-center overflow-hidden">
                                <Image loading="lazy" src={images[selectedImageThree]} width={650} alt={`Image ${selectedImageThree + 1}`}
                                    className="rounded-md object-cover bg-cover image-transition"
                                />
                            </div>
                        </div>

                    </div>
                </div>

                <div className="w-full py-[75px]  bg-indigo-300 ">
                    <div className="container mx-auto grid xl:grid-cols-4 lg:grid-cols-2 md:grid-cols-2 grid-cols-1 relative gap-4 justify-center  ">
                        <div className=" h-[412px] lg:relative ">
                            <div className="w-[360px] h-[412px]  left-0 top-0 absolute opacity-30 bg-white rounded-[15px]" />
                            <div className="lg:w-[313px] w-full h-[195px] lg:left-[23px] text-center top-[117px] absolute">
                                <div className="left-0 top-[105px] absolute text-center text-black text-xl font-normal font-['Poppins']">Explore products and suppliers <br />for your business from millions <br />of offerings worldwide.</div>
                                <div className="left-[8px] top-0 absolute text-center text-black text-3xl font-normal font-['Poppins']">Millions of business <br />offerings</div>
                            </div>
                            <div className="w-[50px] h-[50px] left-[30px] top-[44px] absolute">
                                <div className="w-[50px] h-[50px] left-0 top-0 absolute opacity-30 bg-white rounded-full" >
                                    <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <g id="Icon">
                                            <circle id="Ellipse 174" opacity="0.3" cx="25" cy="25" r="25" fill="white" />
                                            <path id="Vector" d="M25.871 28.8845V38.4121C25.871 39.2854 26.5852 40 27.4581 40H36.9806C37.8535 40 38.5677 39.2854 38.5677 38.4121V28.8845C38.5677 28.0111 37.8535 27.2965 36.9806 27.2965H27.4581C26.5852 27.2965 25.871 28.0111 25.871 28.8845ZM11.5871 40H21.1097C21.9826 40 22.6968 39.2854 22.6968 38.4121V28.8845C22.6968 28.0111 21.9826 27.2965 21.1097 27.2965H11.5871C10.7142 27.2965 10 28.0111 10 28.8845V38.4121C10 39.2854 10.7142 40 11.5871 40ZM10 13.0052V22.5328C10 23.4061 10.7142 24.1207 11.5871 24.1207H21.1097C21.9826 24.1207 22.6968 23.4061 22.6968 22.5328V13.0052C22.6968 12.1318 21.9826 11.4172 21.1097 11.4172H11.5871C10.7142 11.4172 10 12.1318 10 13.0052ZM30.5529 10.4645L23.8077 17.1973C23.6606 17.3442 23.5439 17.5187 23.4642 17.7108C23.3846 17.9029 23.3436 18.1088 23.3436 18.3168C23.3436 18.5248 23.3846 18.7307 23.4642 18.9228C23.5439 19.1149 23.6606 19.2894 23.8077 19.4363L30.5529 26.185C31.1719 26.8043 32.1717 26.8043 32.7907 26.185L39.5359 19.4363C39.683 19.2894 39.7997 19.1149 39.8794 18.9228C39.959 18.7307 40 18.5248 40 18.3168C40 18.1088 39.959 17.9029 39.8794 17.7108C39.7997 17.5187 39.683 17.3442 39.5359 17.1973L32.8066 10.4645C32.1876 9.84518 31.1719 9.84518 30.5529 10.4645Z" fill="#464240" />
                                        </g>
                                    </svg>

                                </div>
                            </div>
                        </div>
                        <div className=" h-[412px] relative">
                            <div className="w-[360px] h-[412px] left-0 top-0 absolute opacity-30 bg-white rounded-[15px]" />
                            <div className="w-[324px] h-[225px] left-[18px] top-[117px] absolute">
                                <div className="left-0 top-[105px] absolute text-center text-black text-xl font-normal font-['Poppins']">Ensure production quality from <br />verified suppliers, with your <br />orders protected from payment <br />to delivery.</div>
                                <div className="left-[2px] top-0 absolute text-center text-black text-3xl font-normal font-['Poppins']">Assured quality and <br />transactions</div>
                            </div>
                            <div className="w-[50px] h-[50px] left-[30px] top-[44px] absolute">
                                <div className="w-[50px] h-[50px] left-0 top-0 absolute opacity-30 bg-white rounded-full" >
                                    <svg width="50" height="50" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <g id="tdesign:secured">
                                            <path id="Vector" d="M15 0.550049L27.5 4.92505V15C27.5 20.1588 24.3338 23.765 21.38 26.0038C19.5979 27.3426 17.6426 28.4337 15.5675 29.2475C15.5313 29.2615 15.4951 29.2753 15.4587 29.2888L15.4275 29.3L15.4187 29.3025L15.415 29.3038C15.415 29.3038 15.4125 29.3038 15 28.125L14.5862 29.305L14.5813 29.3025L14.5725 29.3L14.5413 29.2875C14.3743 29.2259 14.2084 29.1613 14.0437 29.0938C12.1119 28.2971 10.289 27.2584 8.61875 26.0025C5.66875 23.7663 2.5 20.16 2.5 15.0013V4.92505L15 0.550049ZM15 28.125L14.5862 29.305L15 29.45L15.4138 29.305L15 28.125ZM15 26.785L15.0112 26.78C16.7411 26.0657 18.3736 25.1354 19.87 24.0113C22.5425 21.9875 25 19.0288 25 15V6.70005L15 3.20005L5 6.70005V15C5 19.0288 7.4575 21.985 10.13 24.0125C11.6296 25.1388 13.266 26.0704 15 26.785ZM22.59 10.4288L13.7513 19.2675L8.4475 13.965L10.2163 12.1963L13.75 15.7325L20.8212 8.6613L22.59 10.4288Z" fill="#464240" />
                                        </g>
                                    </svg>
                                </div>
                            </div>
                        </div>
                        <div className=" h-[412px] relative">
                            <div className="w-[360px] h-[412px] left-0 top-0 absolute opacity-30 bg-white rounded-[15px]" />
                            <div className="w-[321px] h-[225px] left-[19px] top-[117px] absolute">
                                <div className="left-[21px] top-0 absolute text-center text-black text-3xl font-normal font-['Poppins']">One-stop trading <br />solution</div>
                                <div className="left-0 top-[105px] absolute text-center text-black text-xl font-normal font-['Poppins']">Order seamlessly from product/<br />supplier search to order <br />management, payment, and <br />fulfillment.</div>
                            </div>
                            <div className="w-[50px] h-[50px] left-[30px] top-[44px] absolute">
                                <div className="w-[50px] h-[50px] left-0 top-0 absolute opacity-30 bg-white rounded-full" >
                                    <svg width="50" height="50" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <g id="ri:file-transfer-line">
                                            <path id="Vector" d="M18.75 5H6.25V25H23.75V10H18.75V5ZM3.75 3.74C3.75 3.055 4.30875 2.5 4.99875 2.5H20L26.25 8.75V26.2412C26.2512 26.4054 26.22 26.5682 26.1582 26.7203C26.0965 26.8724 26.0053 27.0108 25.8901 27.1277C25.7748 27.2446 25.6377 27.3376 25.4864 27.4015C25.3352 27.4654 25.1729 27.4989 25.0088 27.5H4.99125C4.66297 27.4977 4.34877 27.3664 4.11652 27.1344C3.88427 26.9023 3.75262 26.5883 3.75 26.26V3.74ZM15 13.75V10L20 15L15 20V16.25H10V13.75H15Z" fill="#2E2E2E" />
                                        </g>
                                    </svg>
                                </div>
                            </div>
                        </div>
                        <div className=" h-[412px] relative">
                            <div className="w-[360px] h-[412px] left-0 top-0 absolute opacity-30 bg-white rounded-[15px]" />
                            <div className="w-[315px] h-[225px] left-[22px] top-[117px] absolute">
                                <div className="left-[6px] top-[105px] absolute text-center text-black text-xl font-normal font-['Poppins']">Get curated benefits, such as <br />discounted samples and <br />dedicated support, tailored to <br />your business growth stage.</div>
                                <div className="left-0 top-0 absolute text-center text-black text-3xl font-normal font-['Poppins']">Personalized trading <br />experience</div>
                            </div>
                            <div className="w-[50px] h-[50px] left-[30px] top-[44px] absolute">
                                <div className="w-[50px] h-[50px] left-0 top-0 absolute opacity-30 bg-white rounded-full" >
                                    <svg width="50" height="50" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <g id="fluent:step-24-regular">
                                            <path id="Vector" d="M18.125 4.0625C18.125 3.2 18.825 2.5 19.6875 2.5H25.9375C26.8 2.5 27.5 3.2 27.5 4.0625V23.4375C27.5 23.971 27.3949 24.4993 27.1908 24.9922C26.9866 25.485 26.6874 25.9329 26.3101 26.3101C25.9329 26.6874 25.485 26.9866 24.9922 27.1908C24.4993 27.3949 23.971 27.5 23.4375 27.5H4.0625C3.2 27.5 2.5 26.8 2.5 25.9375V19.6875C2.5 18.825 3.2 18.125 4.0625 18.125H10V11.5625C10 10.7 10.7 10 11.5625 10H18.125V4.0625ZM20 4.375V10.3125C20 11.175 19.3 11.875 18.4375 11.875H11.875V18.4375C11.875 19.3 11.175 20 10.3125 20H4.375V25.625H23.4375C24.0177 25.625 24.5741 25.3945 24.9843 24.9843C25.3945 24.5741 25.625 24.0177 25.625 23.4375V4.375H20Z" fill="#464240" />
                                        </g>
                                    </svg>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* All order Procsse Section start -------------------------------------------------------------------------------- */}
            <section className="bg-white text-gray-800 scroll-smooth">
                <div className="container mx-auto py-10 relative z-10 overflow-hidden">
                    <h1 className="text-3xl font-medium w-1/2">Streamline ordering from search to fulfillment,
                        all in one place</h1>

                    <div className="w-full flex flex-row py-10">
                        <div className="w-2/5 py-5">

                            {/*Search for matches Image 12 */}
                            <div className="flex flex-col">
                                <div className="lg:flex flex-row cursor-pointer " onClick={() => handleButtonClickFour(12)}>
                                    <div className="flex flex-col ">
                                        <div className={`flex w-[50px] h-[50px] justify-center align-middle relative rounded-full border ${selectedImageFour === 12 ? 'border-indigo-600' : 'border-gray-600'}`}>
                                            <SearchingSvg style={{ fontSize: 25 }} className={`my-auto  ${selectedImageFour === 12 ? 'fill-indigo-600' : 'fill-black'}`} />
                                        </div>
                                        <div className={` my-2 relative mx-6 ${selectedImageFour === 12 ? 'bg-indigo-600 h-[6rem] w-[5px]' : 'bg-black h-[4rem] w-[3px]'}`} />
                                    </div>
                                    <div className="lg:flex flex-col p-3">
                                        <p className={`text-2xl px-5 ${selectedImageFour === 12 ? 'text-indigo-600' : 'text-black'}`}>Search for matches</p>

                                        <p className={`transition duration-700 ease-in-out text-md  px-5 pt-5 font-medium text-gray-600 relative z-10 ${selectedImageFour === 12 ? ' -translate-y-0 pt-5' : 'opacity-0 -translate-y-10 h-0'}`}>Search and filter from millions of product and supplier
                                            offerings to find the matching ones for your business</p>
                                    </div>
                                </div>
                            </div>

                            {/*Identify the right one Image 13 */}
                            <div className="flex flex-col">
                                <div className="lg:flex flex-row cursor-pointer " onClick={() => handleButtonClickFour(13)}>
                                    <div className="flex flex-col ">
                                        <div className={`flex w-[50px] h-[50px] justify-center align-middle relative rounded-full border ${selectedImageFour === 13 ? 'border-indigo-600' : 'border-gray-600'}`}>
                                            <VerifySvg style={{ fontSize: 25 }} className={`my-auto  ${selectedImageFour === 13 ? 'fill-indigo-600' : 'fill-black'}`} />
                                        </div>
                                        <div className={` my-2  relative mx-6 ${selectedImageFour === 13 ? 'bg-indigo-600 h-[7rem] w-[5px]' : 'bg-black h-[4rem] w-[3px]'}`} />
                                    </div>
                                    <div className="lg:flex flex-col p-3">
                                        <p className={`text-2xl px-5 ${selectedImageFour === 13 ? 'text-indigo-600' : 'text-black'}`}>Identify the right one</p>

                                        <p className={`transition duration-700 ease-in-out text-sm  px-5 pt-5 font-medium text-gray-600 relative z-10 ${selectedImageFour === 13 ? ' -translate-y-0 pt-5' : 'opacity-0 -translate-y-10 h-0'}`}>Evaluate product quality and supplier capabilities easily
                                            and efficiently through verified inspections and digital
                                            sourcing tools</p>
                                    </div>
                                </div>
                            </div>

                            {/*Pay with confidence Image 14 */}
                            <div className="flex flex-col">
                                <div className="lg:flex flex-row cursor-pointer " onClick={() => handleButtonClickFour(14)}>
                                    <div className="flex flex-col ">
                                        <div className={`flex w-[50px] h-[50px] justify-center align-middle relative rounded-full border ${selectedImageFour === 14 ? 'border-indigo-600' : 'border-gray-600'}`}>
                                            <DataSvg style={{ fontSize: 25 }} className={`my-auto  ${selectedImageFour === 14 ? 'fill-indigo-600' : 'fill-black'}`} />
                                        </div>
                                        <div className={` my-2  relative mx-6 ${selectedImageFour === 14 ? 'bg-indigo-600 h-[7rem] w-[5px]' : 'bg-black h-[4rem] w-[3px]'} `} />
                                    </div>
                                    <div className="lg:flex flex-col p-3">
                                        <p className={`text-2xl px-5 ${selectedImageFour === 14 ? 'text-indigo-600' : 'text-black'}`}>Pay with confidence</p>

                                        <p className={`transition duration-700 ease-in-out text-sm  px-5 pt-5 font-medium text-gray-600 relative z-10 ${selectedImageFour === 14 ? ' -translate-y-0 pt-5' : 'opacity-0 -translate-y-10 h-0'}`}>Pay for your order in over 20 currencies via 20+ secure
                                            payment methods, including flexible payment terms</p>
                                    </div>
                                </div>
                            </div>

                            {/*Fulfill with transparency Image 15 */}
                            <div className="flex flex-col">
                                <div className="lg:flex flex-row cursor-pointer " onClick={() => handleButtonClickFour(15)}>
                                    <div className="flex flex-col ">
                                        <div className={`flex w-[50px] h-[50px] justify-center align-middle relative rounded-full border ${selectedImageFour === 15 ? 'border-indigo-600' : 'border-gray-600'}`}>
                                            <InternetSvg style={{ fontSize: 25 }} className={`my-auto  ${selectedImageFour === 15 ? 'fill-indigo-600' : 'fill-black'}`} />
                                        </div>
                                        <div className={` my-2  relative mx-6 ${selectedImageFour === 15 ? 'bg-indigo-600 h-[7rem] w-[5px]' : 'bg-black h-[4rem] w-[3px]'}`} />
                                    </div>
                                    <div className="lg:flex flex-col p-3">
                                        <p className={`text-2xl px-5 ${selectedImageFour === 15 ? 'text-indigo-600' : 'text-black'}`}>Fulfill with transparency</p>

                                        <p className={`transition duration-700 ease-in-out text-sm  px-5 pt-5 font-medium text-gray-600 relative z-10 ${selectedImageFour === 15 ? ' -translate-y-0 pt-5' : 'opacity-0 -translate-y-10 h-0'}`}>Get your logistics needs fulfilled with real-time tracking
                                            for 26,000+ routes across 220 countries and regions
                                            powered by Leonido.com Logistics</p>
                                    </div>
                                </div>
                            </div>

                            {/*Manage with ease Image 16 */}
                            <div className="flex flex-col">
                                <div className="lg:flex flex-row cursor-pointer " onClick={() => handleButtonClickFour(16)}>
                                    <div className="flex flex-col ">
                                        <div className={`flex w-[50px] h-[50px] justify-center align-middle relative rounded-full border ${selectedImageFour === 16 ? 'border-indigo-600' : 'border-gray-600'}`}>
                                            <PersonSvg style={{ fontSize: 25 }} className={`my-auto  ${selectedImageFour === 16 ? 'fill-indigo-600' : 'fill-black'}`} />
                                        </div>
                                    </div>
                                    <div className="lg:flex flex-col p-3">
                                        <p className={`text-2xl px-5 ${selectedImageFour === 16 ? 'text-indigo-600' : 'text-black'}`}>Manage with ease</p>

                                        <p className={`transition duration-700 ease-in-out text-sm  px-5 pt-5 font-medium text-gray-600 relative z-10 ${selectedImageFour === 16 ? ' -translate-y-0 pt-5' : 'opacity-0 -translate-y-10 h-0'}`}>Check order status, manage suppliers, track payments
                                            and shipments, and contact after-sales support all via
                                            My Leonido</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="w-3/5 justify-center hidden lg:flex overflow-hidden">
                            <Image loading="lazy" src={images[selectedImageFour]} width={800} height={800} alt={`Image ${selectedImage + 1}`}
                                className="rounded-md object-cover bg-cover image-transition"
                            />
                        </div>
                    </div>

                </div>
                <div className="text-black mx-auto relative overflow-hidden hidden lg:flex">
                    <div className="flex relative w-full ">
                        <div className="flex relative  z-10">
                            <Image
                                loading="lazy"
                                alt={`SignUpImg`}
                                src={SignUpImg}
                                className="object-cover w-full h-full blur-[0.5px]"
                            />

                            <div className="absolute inset-0 bg-gray-900  opacity-40 border border-white lg:w-[200rem]"></div>

                            <div className="absolute flex lg:flex-col flex-col  container inset-0 mx-auto  items-center justify-evenly">
                                <div className=" flex flex-col container items-center justify-center lg:pt-20">
                                    <div className="text-white  me-auto lg:text-[50px] font-extrabold font-['Poppins'] hidden lg:flex">Trade with confidence from production quality <br />to purchase protection</div>
                                </div>
                                <div className="flex gap-5">
                                    <div className=" opacity-30 bg-white rounded-[15px] lg:p-10 p-5 " >
                                        <div className="text-black lg:text-[25px] font-normal font-['Poppins'] pb-3">Ensure production quality with</div>
                                        <div className="flex pb-10">
                                            <div>
                                                <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <g id="material-symbols:verified-outline">
                                                        <path id="Vector" d="M17.9168 46.875L13.9585 40.2083L6.4585 38.5417L7.18766 30.8333L2.0835 25L7.18766 19.1667L6.4585 11.4583L13.9585 9.79167L17.9168 3.125L25.0002 6.14583L32.0835 3.125L36.0418 9.79167L43.5418 11.4583L42.8127 19.1667L47.9168 25L42.8127 30.8333L43.5418 38.5417L36.0418 40.2083L32.0835 46.875L25.0002 43.8542L17.9168 46.875ZM19.6877 41.5625L25.0002 39.2708L30.4168 41.5625L33.3335 36.5625L39.0627 35.2083L38.5418 29.375L42.396 25L38.5418 20.5208L39.0627 14.6875L33.3335 13.4375L30.3127 8.4375L25.0002 10.7292L19.5835 8.4375L16.6668 13.4375L10.9377 14.6875L11.4585 20.5208L7.60433 25L11.4585 29.375L10.9377 35.3125L16.6668 36.5625L19.6877 41.5625ZM22.8127 32.3958L34.5835 20.625L31.6668 17.6042L22.8127 26.4583L18.3335 22.0833L15.4168 25L22.8127 32.3958Z" fill="#FD5400" />
                                                    </g>
                                                </svg>

                                            </div>
                                            <div className="text-orange-600 lg:text-[40px] my-auto font-normal font-['Nunito']">Verified Supplier</div>
                                        </div>
                                        <p >Connect with a variety of suppliers, including Custom
                                            Manufacturers, Brand Holders, and Multispecialty Suppliers,
                                            that have verified credentials and capabilities.</p>
                                    </div>
                                    <div className=" opacity-30 bg-white rounded-[15px] lg:p-10 p-5 " >
                                        <div className="text-black lg:text-[25px] font-normal font-['Poppins'] pb-3">EProtect your purchases with</div>
                                        <div className="flex pb-10">
                                            <div>
                                                <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <g id="fontisto:money-symbol" clip-path="url(#clip0_1119_2620)">
                                                        <path id="Vector" d="M24.9145 38.3627C24.6975 41.5891 23.2358 44.605 20.8377 46.7743C18.4396 48.9435 15.2927 50.0965 12.0608 49.9899C8.82885 49.8833 5.76471 48.5255 3.51475 46.203C1.26479 43.8804 0.00493902 40.7747 0.000985894 37.5411C-0.00296723 34.3074 1.24928 31.1987 3.49356 28.8706C5.73784 26.5426 8.79865 25.1773 12.0303 25.0628C15.2619 24.9483 18.4117 26.0936 20.8151 28.257C23.2185 30.4203 24.6876 33.4327 24.9124 36.6585L24.9145 36.6981C25.1315 33.4717 26.5933 30.4558 28.9914 28.2866C31.3895 26.1173 34.5364 24.9643 37.7683 25.0709C41.0002 25.1775 44.0644 26.5353 46.3143 28.8578C48.5643 31.1804 49.8241 34.2861 49.8281 37.5197C49.832 40.7534 48.5798 43.8622 46.3355 46.1902C44.0912 48.5182 41.0304 49.8835 37.7988 49.998C34.5672 50.1125 31.4174 48.9672 29.014 46.8039C26.6106 44.6405 25.1415 41.6281 24.9166 38.4023L24.9145 38.3627ZM26.5666 37.5835C26.5668 39.0011 26.8461 40.4048 27.3887 41.7144C27.9313 43.0241 28.7266 44.214 29.7291 45.2163C30.7316 46.2186 31.9216 47.0136 33.2314 47.556C34.5411 48.0983 35.9449 48.3774 37.3624 48.3773C38.78 48.3771 40.1837 48.0978 41.4934 47.5552C42.803 47.0126 43.9929 46.2173 44.9952 45.2148C45.9975 44.2123 46.7925 43.0223 47.3349 41.7125C47.8773 40.4028 48.1563 38.999 48.1562 37.5814C48.1559 34.7185 47.0184 31.9729 44.9937 29.9487C42.9691 27.9245 40.2233 26.7874 37.3604 26.7877C34.4974 26.788 31.7518 27.9255 29.7276 29.9502C27.7034 31.9748 26.5663 34.7206 26.5666 37.5835ZM1.67911 37.5294V37.5835C1.67911 39.7183 2.31216 41.8052 3.49819 43.5802C4.68422 45.3552 6.36998 46.7387 8.34228 47.5557C10.3146 48.3726 12.4848 48.5864 14.5786 48.1699C16.6724 47.7534 18.5957 46.7254 20.1052 45.2159C21.6147 43.7063 22.6427 41.7831 23.0592 39.6893C23.4757 37.5955 23.2619 35.4252 22.445 33.4529C21.628 31.4806 20.2446 29.7949 18.4696 28.6089C16.6945 27.4228 14.6077 26.7898 12.4729 26.7898C9.62379 26.8001 6.89345 27.9323 4.87319 29.9413C2.85293 31.9502 1.7054 34.6741 1.67911 37.5231V37.5294ZM8.72286 41.6669C8.18664 40.9747 7.84243 40.1533 7.72495 39.2856L7.72286 39.2606H6.5562V37.9752H7.5562V37.0794H6.5562V35.7939H7.78536C7.99578 34.8148 8.44786 33.9627 9.07495 33.2731L9.07078 33.2773C9.59787 32.6791 10.2464 32.2 10.9731 31.872C11.6998 31.5441 12.4881 31.3747 13.2854 31.3752H13.3249C14.3354 31.3814 15.2937 31.5856 16.1687 31.9544L16.1187 31.9356L15.6187 34.0606C14.9817 33.7298 14.274 33.5583 13.5562 33.5606H13.4999C12.6104 33.5606 11.8124 33.946 11.2604 34.5585L11.2583 34.5606C10.9895 34.8898 10.7791 35.2794 10.6499 35.7044L10.6437 35.7273H15.2104V37.0148H10.3437V37.8481H15.2666V39.1356H10.6249C10.7062 39.6356 10.927 40.0731 11.2416 40.4231L11.2395 40.421C11.5495 40.744 11.9255 40.9962 12.3418 41.1605C12.7582 41.3248 13.2051 41.3974 13.652 41.3731H13.6437C14.3914 41.3684 15.1282 41.1932 15.7979 40.8606L15.7687 40.8731L16.1645 43.0669C15.2691 43.5413 14.2717 43.7909 13.2583 43.7939L13.1124 43.796C12.2697 43.7964 11.4379 43.6064 10.6789 43.2402C9.91987 42.8741 9.25337 42.3412 8.72911 41.6814L8.72078 41.671L8.72286 41.6669ZM33.277 43.5127V42.0585C34.3833 41.6127 35.1729 40.5981 35.2895 39.3856V39.3731C35.3028 39.123 35.2832 38.8723 35.2312 38.6273L35.2354 38.646H33.4458V36.746H34.8999C34.7877 36.2801 34.7317 35.8024 34.7333 35.3231V35.2314C34.7333 34.7114 34.8427 34.1972 35.0543 33.7222C35.266 33.2472 35.5752 32.8221 35.9618 32.4743C36.3484 32.1266 36.8039 31.864 37.2986 31.7038C37.7933 31.5435 38.3162 31.489 38.8333 31.5439L38.8166 31.5419L38.952 31.5398C39.6749 31.5398 40.3583 31.7044 40.9687 32.0002L40.9416 31.9877L40.502 34.0564C40.0186 33.8001 39.4729 33.6846 38.927 33.7231H38.9354C38.7083 33.6982 38.4786 33.7247 38.2631 33.8007C38.0477 33.8767 37.8522 34.0002 37.6911 34.1621C37.53 34.324 37.4074 34.5202 37.3325 34.7359C37.2576 34.9517 37.2322 35.1816 37.2583 35.4085V35.4023C37.2583 35.8794 37.3208 36.3419 37.4333 36.7835L37.4249 36.7439H39.9416V38.644H37.6999V38.6773C37.6999 39.1231 37.6395 39.5544 37.5249 39.9648L37.5333 39.9314C37.347 40.4259 37.0406 40.8662 36.6416 41.2127L36.6374 41.2169V41.2731H41.4479V43.5106L33.277 43.5127ZM24.9145 13.3085C24.7026 16.5347 23.2453 19.5523 20.8501 21.7241C18.4549 23.8959 15.3095 25.0518 12.078 24.9479C8.84654 24.8439 5.78194 23.4881 3.53135 21.1669C1.28077 18.8456 0.0203789 15.7406 0.0163324 12.5074C0.0122859 9.27424 1.2649 6.16605 3.50967 3.83917C5.75443 1.51229 8.81563 0.148859 12.0469 0.036793C15.2781 -0.0752729 18.4264 1.07279 20.827 3.23857C23.2275 5.40434 24.6925 8.41828 24.9124 11.6439L24.9145 11.6814C25.1261 8.46842 26.5781 5.46336 28.9638 3.30076C31.3495 1.13816 34.4822 -0.01271 37.7005 0.0911373C40.9188 0.194985 43.9708 1.54542 46.2122 3.85732C48.4535 6.16922 49.7087 9.26163 49.7127 12.4816C49.7167 15.7016 48.4693 18.7972 46.2338 21.1147C43.9983 23.4322 40.9496 24.7903 37.7316 24.9022C34.5136 25.0141 31.378 23.8711 28.9868 21.7145C26.5957 19.5579 25.1363 16.5564 24.9166 13.344L24.9145 13.3085ZM26.5666 12.4752C26.5665 13.8928 26.8456 15.2965 27.3879 16.6063C27.9303 17.916 28.7253 19.1061 29.7276 20.1086C30.7299 21.1111 31.9198 21.9063 33.2295 22.4489C34.5391 22.9915 35.9428 23.2709 37.3604 23.271C38.778 23.2712 40.1817 22.9921 41.4914 22.4497C42.8012 21.9074 43.9913 21.1123 44.9937 20.11C45.9962 19.1078 46.7915 17.9178 47.3341 16.6082C47.8767 15.2986 48.1561 13.8949 48.1562 12.4773C48.1567 9.61433 47.02 6.86841 44.9959 4.8436C43.9938 3.84102 42.8039 3.04565 41.4943 2.50291C40.1847 1.96017 38.7811 1.68068 37.3635 1.68041C34.5005 1.67986 31.7546 2.81663 29.7298 4.84066C27.705 6.86468 26.5672 9.61224 26.5666 12.4752ZM1.67911 12.4752C1.67967 15.3379 2.81739 18.0831 4.842 20.1069C6.86662 22.1308 9.61227 23.2674 12.4749 23.2669C15.3376 23.2663 18.0828 22.1286 20.1067 20.104C22.1305 18.0794 23.2672 15.3337 23.2666 12.471C23.2666 9.60871 22.1297 6.8636 20.1059 4.83944C18.0822 2.81527 15.3373 1.67784 12.4749 1.67728C9.61512 1.68716 6.87521 2.82747 4.85279 4.84949C2.83038 6.87151 1.68955 9.6112 1.67911 12.471V12.4752ZM11.7458 19.8085V17.4502C10.9964 17.4068 10.2748 17.1518 9.66453 16.7148L9.67703 16.7231C9.29242 16.4196 8.98163 16.0328 8.76801 15.5918C8.5544 15.1509 8.44351 14.6672 8.4437 14.1773L8.44786 14.0335V14.0398H10.2937C10.2566 14.4787 10.3834 14.9158 10.6496 15.2667C10.9159 15.6176 11.3027 15.8574 11.7354 15.9398L11.7458 15.9419V13.0335C11.5045 12.9704 11.2613 12.9148 11.0166 12.8669C10.4136 12.7894 9.85944 12.4951 9.45764 12.0388C9.05584 11.5826 8.8339 10.9957 8.83328 10.3877V10.3356C8.83328 9.44395 9.27287 8.65645 9.94786 8.1752L9.9562 8.16895C10.4819 7.80187 11.0917 7.57329 11.7291 7.50437L11.7458 7.50228V5.14812H13.1999V7.55437C13.9229 7.61062 14.577 7.8752 15.1104 8.2877L15.102 8.28145C15.7854 8.8002 16.2229 9.61478 16.2229 10.5294L16.2208 10.6356V10.6314H14.3749V10.5877C14.3752 10.2426 14.2622 9.90699 14.0533 9.63228C13.8445 9.35757 13.5513 9.15895 13.2187 9.06687L13.2083 9.06478V11.6377C13.6562 11.7502 14.0416 11.8627 14.5499 11.971C15.1562 12.121 15.6624 12.4794 15.9999 12.9627L16.0062 12.971C16.3529 13.4178 16.5307 13.9726 16.5083 14.5377C16.5083 15.4752 16.0208 16.2981 15.2874 16.7669L15.277 16.7731C14.6628 17.1769 13.9509 17.4073 13.2166 17.4398H13.2083V19.7877L11.7458 19.8085ZM13.1979 16.0002C14.1499 15.8877 14.5979 15.4398 14.5979 14.6564L14.5999 14.5773C14.6 14.3574 14.5296 14.1434 14.3991 13.9664C14.2687 13.7894 14.085 13.6589 13.8749 13.5939L13.8687 13.5919C13.6624 13.4925 13.4448 13.4184 13.2208 13.371L13.202 13.3669L13.1979 16.0002ZM10.6833 10.0669C10.6833 10.6273 11.0166 11.0189 11.7458 11.1856V8.94812C11.0187 9.11687 10.6833 9.45228 10.6833 10.0669ZM35.9229 19.1669V12.2877C35.0541 12.5939 34.1979 12.9106 33.3333 13.2231V12.1148C34.1999 11.7981 35.0687 11.4856 35.9229 11.1585V10.571C35.0604 10.8648 34.1958 11.1939 33.3333 11.5023V10.3981C34.1958 10.0752 35.0708 9.76687 35.9229 9.43562V5.34812H37.3145V8.92728C38.7187 8.41895 40.1354 7.88353 41.552 7.37312V8.52103C40.1354 9.02937 38.7312 9.54603 37.3145 10.0544V10.646C38.7291 10.1335 40.1479 9.6002 41.552 9.09187V10.2335C40.1479 10.7544 38.727 11.2606 37.3145 11.7731V17.7044C38.6376 17.5329 39.8531 16.886 40.7344 15.8844C41.6157 14.8828 42.1025 13.5948 42.1041 12.2606H43.5499V12.4794C43.5205 13.4929 43.2695 14.4877 42.8145 15.3939L42.8333 15.3544C42.4451 16.1224 41.9214 16.8141 41.2874 17.396L41.2812 17.4002C40.5612 18.0621 39.7073 18.5617 38.7775 18.865C37.8476 19.1684 36.8635 19.2685 35.8916 19.1585L35.9229 19.1606V19.1669Z" fill="#FD5400" />
                                                    </g>
                                                    <defs>
                                                        <clipPath id="clip0_1119_2620">
                                                            <rect width="50" height="50" fill="white" />
                                                        </clipPath>
                                                    </defs>
                                                </svg>
                                            </div>
                                            <div className="text-orange-600 lg:text-[40px] font-normal font-['Nunito']">Trade Assurance</div>
                                        </div>
                                        <p >Source confidently for your business knowing that orders made
                                            through Trade Assurance on Alibaba.com are protected, from
                                            payment to delivery and after-sales.</p>
                                    </div>
                                </div>
                                <div className=" flex flex-col container items-center justify-center pb-20 gap-10">
                                    <div className="text-white text-[40px] font-bold font-['Poppins'] ">Ready to get started?</div>
                                    <div className="text-white text-[25px] font-medium font-['Poppins']">Explore millions of products from trusted suppliers by signing up today!</div>
                                    <div className="w-[157px] h-[58px] p-2.5 bg-orange-600 rounded-[30px] justify-center items-center gap-2.5 inline-flex">
                                        <div className="text-white text-[25px] font-normal font-['Poppins'] cursor-pointer">Sign Up</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Management Capability End --------------------------------------------------------------------------------------- */}

            {/* Footer Section start----------------------------------------------------------------------- */}
            <section>
                <Footer />
            </section>
            {/* Footer Section End----------------------------------------------------------------------- */}
        </>
    )
}
