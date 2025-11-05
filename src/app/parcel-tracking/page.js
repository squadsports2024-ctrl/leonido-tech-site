'use client'
import { useEffect } from "react";


import Banner from "../assets/img/parcel-tracking-mg/Banner.png";
import EndImg from "../assets/img/parcel-tracking-mg/End-to-end.png";
import PreintegratedImg from "../assets/img/parcel-tracking-mg/pre-integrated.png";
import OfferABrandImg from "../assets/img/parcel-tracking-mg/offer-a-brand.png";
import EnhanceImg from "../assets/img/parcel-tracking-mg/enhance.png";
import StandardizeImg from "../assets/img/parcel-tracking-mg/standardize.png";
import ShareDataImg from "../assets/img/parcel-tracking-mg/share-data.png";
import Mesure2Img from "../assets/img/parcel-tracking-mg/mesure1.png";
import Mesure1Img from "../assets/img/parcel-tracking-mg/mesure2.png";

// scroll Img
import DhlImg from '../assets/img/scrollImg/Dhl.png';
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
import EcomSolutions from "../components/e-com solutions/EcomSolution";
import ServiceCard from "../components/Card";

export default function ParcelTrack() {
    useEffect(() => {
        AOS.init({
            duration: 800,
            once: true,
        })
    }, []);

    const services = [
        {
            title: 'Multicarrier Parcel Tracking',
            description: 'Enable end to end parcel tracking and track voluminous parcel data on a single screen',
        },
        {
            title: 'Harmonize Parcel Data',
            description: 'Map large volumes of raw data to standardised formats with a user-friendly interface',
        },
        {
            title: 'Complete Automation',
            description: 'Enhance your e-commerce ecosystem with complete automation by connecting your CRMs, ERPs, OMS and WMS.',
        },
        {
            title: 'Pre-Built Integrations',
            description: 'Easily connect with all your carrier partners with pre-built integrations and sync tracking event data regularly',
        },
        {
            title: 'Branded Tracking Page',
            description: 'Allow customers to track their parcels through a branded tracking page with your domain, logo and colors',
        },
        {
            title: 'Proactive Communication',
            description: 'Send branded email notifications and allow shoppers to track their parcel delivery status',
        },
        {
            title: 'Reduce WISMO Calls',
            description: 'Equip your customers with real-time tracking information and reduce the burden on your support staff',
        },
        {
            title: 'Upsell With Promotions',
            description: 'Publish special promotions & discounts on your branded tracking page and unlock repeat purchases',
        },
        {
            title: 'Tag Critical Parcels',
            description: 'Empower your customer staff team to tag critical parcels and track them across various carriers and geographies',
        },
    ];

    return (
        <>

            {/* // -hero start----------------------------------------------------------------------------- */}
            <section className="bg-white text-gray-800 mb-10 pt-20 lg:pt-10">
                <div className=" container text-black mx-auto">
                    <div className="flex py-12  lg:py-36">
                        <div data-aos="zoom-in-up"
                            data-aos-offset="100"
                            data-aos-duration="600" className="w-full lg:w-1/2 ">
                            <h2 className="text-3xl text-center lg:text-left lg:text-5xl font-normal">
                                Parcel Tracking
                            </h2>
                            <p className="my-5 text-center lg:text-left text-xl text-gray-400">
                                Get real-time visibility on parcels through our scalable
                                cloud-based system. It processes extensive parcel data
                                for uniform, instant tracking across logistics partners and
                                locations. Enhance post purchase experience with
                                standardized tracking data and keep your customers
                                informed about their parcel deliveries.
                            </p>
                            <div className="flex justify-center lg:justify-start lg:left ">
                                <Link href={"#"} className="bg-indigo-50 px-5 py-3 rounded hover:bg-indigo-800 hover:text-white">
                                    Get A Demo
                                </Link>
                            </div>

                        </div>
                        <div className="w-1/2 hidden lg:flex justify-center">
                            <Image src={Banner} alt="Banner Image" />
                        </div>

                    </div>
                </div>
            </section>

            {/* // -hero End----------------------------------------------------------------------------- */}
            <section className="bg-white text-gray-800 mb-10  rounded-md">
                <div className="container  py-5 mx-auto flex flex-col lg:flex-row justify-center px-2  rounded-md">
                    <div data-aos="zoom-in-up"
                        data-aos-offset="100"
                        data-aos-duration="600" className="w-full lg:1/3 flex border justify-center flex-col bg-indigo-950 p-10 border-black text-white">
                        <p className="pt-2 font-medium text-xl">Multiple carriers, one system</p>
                        <p className="pt-2 text-gray-200">Process and standardize large volumes of parcel data from
                            multiple carriers, aggregators, and other sources with a fast
                            cloud-based system.</p>
                    </div>
                    <div className="w-1/6  justify-center hidden lg:flex">
                        <span className="w-[10px] bg-yellow-400 rounded-md"></span>
                    </div>
                    <div data-aos="zoom-in-up"
                        data-aos-offset="100"
                        data-aos-duration="600" className="w-full lg:1/3 flex border justify-center flex-col bg-indigo-50 p-10 border-white text-black">
                        <p className="pt-2 font-medium text-xl">Branded Tracking Communication</p>
                        <p className="pt-2 ">Get centralized parcel tracking information and offer a
                            branded tracking page, proactive communication, and
                            timely notifications about tracking updates to your customers</p>
                    </div>
                </div>
                <div data-aos="zoom-in-up"
                    data-aos-offset="100"
                    data-aos-duration="600" className=" flex justify-center py-8">
                    <button className="bg-indigo-50 font-semibold rounded-[5px] font-sans shadow px-5 py-3 text-black  hover:bg-orange-400 hover:text-white">
                        EXPLORE MORE INSIGHTS
                    </button>
                </div>
            </section>
            {/* Market place start ----------------------------------------------------------------------------------- */}
            <section>
                <EcomSolutions />
            </section>
            {/* Market place end----------------------------------------------------------------------------------- */}

            {/* All order Procsse Section start -------------------------------------------------------------------------------- */}
            <section className="bg-white text-gray-800 mb-10">
                <div data-aos="fade-left"
                    data-aos-offset="100"
                    data-aos-duration="600" className="container py-5 mx-auto flex flex-col px-2 ">
                    <div className="w-full flex flex-col lg:flex-row">
                        <div className="lg:w-1/2 py-5 px-5 lg:px-14 flex justify justify-center flex-col">
                            <h4 className="text-2xl py-5 ">End-to-end parcel tracking</h4>
                            <p className="text-md py-2 ">Effortlessly keep track of all your packages across various carriers
                                and geographies with real-time tracking updates.</p>
                            <p className="text-md py-2 ">Tag critical parcels and enable your customer service staff to discover
                                them easily</p>
                            <p className="text-md py-2 ">Expand your shipping business globally with a system that scales with
                                your growth</p>
                        </div>
                        <div className="lg:w-1/2 px-5 lg:px-16">
                            <Image loading="lazy" className={"rounded"} src={EndImg} alt="All Orders" />
                        </div>
                    </div>
                </div>
                <div data-aos="fade-right"
                    data-aos-offset="100"
                    data-aos-duration="600" className="container py-5 mx-auto flex flex-col px-2 ">
                    <div className="w-full flex flex-col lg:flex-row">
                        <div className=" w-full hidden lg:flex lg:w-1/2 px-16 ">
                            <Image loading="lazy" className={"rounded"} src={PreintegratedImg} alt="All Orders" />
                        </div>
                        <div className="w-full lg:w-1/2 py-5 px-5 lg:px-14 flex justify justify-center flex-col">
                            <h4 className="text-2xl py-5 ">Pre-integrated with global shipping
                                carriers</h4>
                            <p className="text-md py-2 ">Access an extensive library of pre-integrated global network of
                                shipping carriers.</p>
                            <p className="text-md py-2 ">Manage both existing and new carrier integrations through a
                                user-friendly interface.</p>
                            <p className="text-md py-2 ">Get accurate tracking information with real-time data feed.</p>
                            <p className="text-md py-2 ">Achieve complete automation by connecting your entire tech
                                ecosystem of CRMs, ERPs, OMS and WMS.</p>
                        </div>
                        <div className=" w-full flex lg:hidden lg:w-1/2 px-5 lg:px-16 ">
                            <Image loading="lazy" className={"rounded"} src={PreintegratedImg} alt="All Orders" />
                        </div>
                    </div>
                </div>
                <div data-aos="fade-left"
                    data-aos-offset="100"
                    data-aos-duration="600" className="container py-5 mx-auto flex flex-col px-2 ">
                    <div className="w-full flex  flex-col lg:flex-row">
                        <div className="w-full lg:w-1/2 py-5 px-5 lg:px-14 flex justify justify-center flex-col">
                            <h4 className="text-2xl py-5 ">Offer a branded tracking experience</h4>
                            <p className="text-md py-2 ">Build a custom branded tracking page with your logo and relay
                                shipment tracking updates.</p>
                            <p className="text-md py-2 ">Publish the branded tracking page on your website so customers
                                can track their parcels and boost your site s viewership.</p>
                            <p className="text-md py-2 ">Allow customers to view special promotions & discounts while they
                                track their parcels on your branded tracking page.</p>
                        </div>
                        <div className="w-full flex lg:w-1/2 px-5 lg:px-16 ">
                            <Image loading="lazy" className={"rounded"} src={OfferABrandImg} alt="All Orders" />
                        </div>
                    </div>
                </div>

                <div data-aos="fade-right"
                    data-aos-offset="100"
                    data-aos-duration="600" className="container py-5 mx-auto flex flex-col px-2 ">
                    <div className="w-full flex  flex-col lg:flex-row">
                        <div className="w-full hidden lg:flex lg:w-1/2 px-16">
                            <Image loading="lazy" className={"rounded"} src={EnhanceImg} alt="All Orders" />
                        </div>
                        <div className="w-full lg:w-1/2 py-5 px-5 lg:px-14 flex justify justify-center flex-col">
                            <h4 className="text-2xl py-5 ">Enhance the post purchase experience</h4>
                            <p className="text-md py-2 ">Boost your brand identity by enabling branded notifications for your
                                end customers.</p>
                            <p className="text-md py-2 ">Automate branded notifications for each tracking milestone.</p>
                            <p className="text-md py-2 ">Send notifications on multiple communication channels- e-mails, SMS
                                and WhatsApp.</p>
                            <p className="text-md py-2 ">Proactively reduce WISMO calls for your customer service team.</p>
                        </div>
                        <div className=" w-full flex lg:hidden lg:w-1/2 px-5 lg:px-16 ">
                            <Image loading="lazy" className={"rounded"} src={EnhanceImg} alt="All Orders" />
                        </div>
                    </div>
                </div>
                <div data-aos="fade-left"
                    data-aos-offset="100"
                    data-aos-duration="600" className="container py-5 mx-auto flex flex-col px-2 ">
                    <div className="w-full flex  flex-col lg:flex-row">
                        <div className="w-full lg:w-1/2 py-5 px-5 lg:px-14 flex justify justify-center flex-col">
                            <h4 className="text-2xl py-5 ">Standardize raw tracking events</h4>
                            <p className="text-md py-2 ">Simplify carrier tracking with an intuitive and user-friendly interface
                                allowing you to map large volumes of raw data to standardised
                                formats.</p>
                            <p className="text-md py-2 ">Streamline up to 60K+ events per minute without any lags across
                                multiple carriers, time zones, and locations.</p>
                            <p className="text-md py-2 ">Reduce dependency on your carrier management teams with standardized tracking data from all carriers.</p>
                        </div>
                        <div className=" w-full flex lg:w-1/2 px-5 lg:px-16 ">
                            <Image loading="lazy" className={"rounded"} src={StandardizeImg} alt="All Orders" />
                        </div>
                    </div>
                </div>

                <div data-aos="fade-right"
                    data-aos-offset="100"
                    data-aos-duration="600" className="container py-5 mx-auto flex flex-col px-2 ">
                    <div className="w-full flex  flex-col lg:flex-row">
                        <div className="w-full hidden lg:flex lg:w-1/2 px-16">
                            <Image loading="lazy" className={"rounded"} src={ShareDataImg} alt="All Orders" />
                        </div>
                        <div className="w-full lg:w-1/2 py-5 px-5 lg:px-14 flex justify justify-center flex-col">
                            <h4 className="text-2xl py-5 ">Share data with partners via Open API hub</h4>
                            <p className="text-md py-2 ">Easily share tracking information with marketplaces and any other
                                e-commerce platform in your ecosystem.</p>
                            <p className="text-md py-2 ">Enable your e-commerce partners to use real-time tracking information
                                through your system for better decision making.</p>
                            <p className="text-md py-2 ">Facilitate secure and low-latency exchange of shipping information with
                                your e-commerce partners.</p>
                        </div>
                        <div className=" w-full flex lg:hidden lg:w-1/2 px-5 lg:px-16 ">
                            <Image loading="lazy" className={"rounded"} src={ShareDataImg} alt="All Orders" />
                        </div>
                    </div>
                </div>
                <div data-aos="fade-left"
                    data-aos-offset="100"
                    data-aos-duration="600" className="container py-5 mx-auto flex flex-col px-2 ">
                    <div className="w-full flex  flex-col lg:flex-row">
                        <div className="w-full lg:w-1/2 py-5 px-5 lg:px-14 flex justify justify-center flex-col">
                            <h4 className="text-2xl py-5 ">Measure delivery performance</h4>
                            <p className="text-md py-2 ">Stay on top of your shipments, deliveries, exceptions, and returns
                                with complete visibility into every stage of the shipment journey.</p>
                            <p className="text-md py-2 ">Gain valuable business, operational, and technical insights with
                                sophisticated data visualization.</p>
                            <p className="text-md py-2 ">Make data-driven decisions & gain competitive edge with Leonido’s
                                insightful & powerful dashboards.</p>
                        </div>
                        <div className=" w-full flex lg:w-1/2 px-5 lg:px-16 ">
                            <Image loading="lazy" className={"rounded"} src={Mesure2Img} alt="All Orders" />
                            <div className="absolute top-40 right-28">
                                <Image loading="lazy" className={"rounded"} src={Mesure1Img} alt="All Orders" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* All order Procsse Section start -------------------------------------------------------------------------------- */}
            <section className="bg-gray-200 text-gray-800">
                <div className="container py-24 mx-auto flex flex-col px-5  ">
                    <div className="w-50 lg:px-18  mb-14">
                        <h3 className="text-2xl text-black font-semibold">Leonido Parcel Tracking Capabilities</h3>
                        <div className="border-b-8 border-orange-400 w-1/6 py-2" />
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-10 mx-28">
                            {services.map((service, index) => (
                                <ServiceCard key={index} title={service.title} description={service.description} />
                            ))}
                        </div>
                </div>
            </section>
            {/* Management Capability End --------------------------------------------------------------------------------------- */}

            {/* meet the leonido E-commerce start */}
            <section className="bg-indigo-950 text-white ">
                <div className="container py-24 mx-auto flex flex-col px-2  ">
                    <div data-aos="zoom-in-up"
                        data-aos-offset="100"
                        data-aos-duration="600" className="lg:p-10 pb-5">
                        <h1 className="text-xl pb-3 lg:pb-10">Meet the Leonido e-commerce cloud</h1>
                        <p className="lg:w-[40rem] text-gray-200">Our diverse and multicultural fabric is woven in a way that each
                            Leonido workers gets complete freedom and opportunity to realize
                            and explore their fullpotential ourselves.</p>
                    </div>
                    <div className=" grid grid-cols-2 lg:grid-cols-6  lg:px-10" >
                        <Link href={"/order-management"} data-aos="zoom-in-up"
                            data-aos-offset="100"
                            data-aos-duration="600" className={"w-full lg:w-36 p-5 border border-gray-400 rounded cursor-pointer hover:bg-orange-400 "}>
                            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 576 512" height="3em" width="3em" xmlns="http://www.w3.org/2000/svg"><path d="M504.717 320H211.572l6.545 32h268.418c15.401 0 26.816 14.301 23.403 29.319l-5.517 24.276C523.112 414.668 536 433.828 536 456c0 31.202-25.519 56.444-56.824 55.994-29.823-.429-54.35-24.631-55.155-54.447-.44-16.287 6.085-31.049 16.803-41.548H231.176C241.553 426.165 248 440.326 248 456c0 31.813-26.528 57.431-58.67 55.938-28.54-1.325-51.751-24.385-53.251-52.917-1.158-22.034 10.436-41.455 28.051-51.586L93.883 64H24C10.745 64 0 53.255 0 40V24C0 10.745 10.745 0 24 0h102.529c11.401 0 21.228 8.021 23.513 19.19L159.208 64H551.99c15.401 0 26.816 14.301 23.403 29.319l-47.273 208C525.637 312.246 515.923 320 504.717 320zM403.029 192H360v-60c0-6.627-5.373-12-12-12h-24c-6.627 0-12 5.373-12 12v60h-43.029c-10.691 0-16.045 12.926-8.485 20.485l67.029 67.029c4.686 4.686 12.284 4.686 16.971 0l67.029-67.029c7.559-7.559 2.205-20.485-8.486-20.485z"></path></svg>
                            <p>Order Management</p>
                        </Link>
                        <Link href={"/warehouse-management"} data-aos="zoom-in-up"
                            data-aos-offset="100"
                            data-aos-duration="600" className={"w-full lg:w-36 p-5 border border-gray-400 rounded cursor-pointer hover:bg-orange-400"}>
                            <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="3em" width="3em" xmlns="http://www.w3.org/2000/svg"><path stroke="none" d="M0 0h24v24H0z" fill="none"></path><path d="M3 21v-13l9 -4l9 4v13"></path><path d="M13 13h4v8h-10v-6h6"></path><path d="M13 21v-9a1 1 0 0 0 -1 -1h-2a1 1 0 0 0 -1 1v3"></path></svg>
                            <p>Warehouse Management</p>
                        </Link>
                        <Link href={"/control-tower"} data-aos="zoom-in-up"
                            data-aos-offset="100"
                            data-aos-duration="600" className={"w-full lg:w-36 p-5 border border-gray-400 rounded cursor-pointer hover:bg-orange-400"}>
                            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="3em" width="3em" xmlns="http://www.w3.org/2000/svg"><path d="M352 21v18h39v16h18V39h39V21h-96zm35 52l-40 30h106l-40-30h-26zM69.48 120.5l-8.96 15.6 110.98 63.7 35.6 20.4 33.6-58.7-77 13.1-94.22-54.1zM329 121v30h30v-30h-30zm48 0v30h46v-30h-46zm64 0v30h30v-30h-30zm-103 48l34.5 46h55l34.5-46H338zm39 64v30h46v-30h-46zm0 48v206h46V281h-46zM68.52 329L34.3 375H359v-46H68.52zM25 393v94h30v-64h66v64h238v-94H25zm416 .5V487h46v-65.9l-46-27.6zM160 439h48v18h-48v-18zm96 0h48v18h-48v-18zm-183 2v46h30v-46H73z"></path></svg>
                            <p>Control Tower</p>
                        </Link>
                        <Link href={"/operation-experience"} data-aos="zoom-in-up"
                            data-aos-offset="100"
                            data-aos-duration="600" className={"w-full lg:w-36 p-5 border border-gray-400 rounded cursor-pointer  hover:bg-orange-400"}>
                            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="3em" width="3em" xmlns="http://www.w3.org/2000/svg"><path d="M256.977 22.395c-16.8 0-32.49 7.65-45.864 20.177-13.372 12.53-24.82 29.98-34.363 51.117-2 4.428-3.91 9.03-5.736 13.777-5.035-.793-9.986-1.442-14.83-1.926-5.77-.575-11.4-.932-16.87-1.06-16.42-.39-31.427 1.275-44.58 5.262-17.536 5.317-32.006 15.083-40.406 29.63-8.4 14.55-9.62 31.964-5.457 49.81 4.165 17.845 13.552 36.484 27.087 55.318 2.84 3.95 5.874 7.912 9.076 11.873-3.198 3.957-6.228 7.913-9.064 11.86-13.536 18.833-22.923 37.472-27.087 55.318-4.164 17.846-2.943 35.26 5.457 49.807 8.4 14.55 22.87 24.315 40.406 29.63 17.537 5.318 38.373 6.507 61.45 4.202 4.838-.484 9.78-1.13 14.808-1.922 1.83 4.755 3.743 9.366 5.746 13.802 9.543 21.14 20.99 38.587 34.363 51.116 13.373 12.528 29.065 20.18 45.864 20.18 16.798 0 32.49-7.652 45.863-20.18 13.372-12.53 24.82-29.977 34.363-51.116 2.003-4.436 3.916-9.045 5.746-13.8 5.022.79 9.96 1.437 14.794 1.92 23.078 2.304 43.915 1.115 61.45-4.202 17.538-5.316 32.008-15.082 40.408-29.63 8.4-14.55 9.62-31.962 5.457-49.807-4.165-17.845-13.553-36.484-27.087-55.318-2.837-3.946-5.867-7.902-9.065-11.86 3.202-3.96 6.237-7.92 9.076-11.872 13.535-18.834 22.922-37.473 27.086-55.318 4.164-17.846 2.943-35.26-5.457-49.81-8.4-14.547-22.87-24.313-40.406-29.63-13.152-3.987-28.16-5.652-44.578-5.263-5.474.128-11.105.485-16.874 1.06-4.84.484-9.787 1.133-14.817 1.925-1.828-4.746-3.738-9.347-5.737-13.776-9.543-21.14-20.99-38.59-34.363-51.118-13.373-12.528-29.065-20.177-45.863-20.177zm0 18.687c11.205 0 22.192 4.923 33.086 15.13 10.893 10.205 21.297 25.653 30.107 45.167 1.404 3.11 2.765 6.334 4.086 9.643-21.417 4.762-44.1 12.068-67.285 21.83-23.18-9.76-45.86-17.064-67.273-21.826 1.322-3.31 2.68-6.536 4.086-9.648 8.81-19.515 19.214-34.963 30.108-45.17 10.894-10.205 21.88-15.128 33.087-15.128zm-123.59 82.057c1.804-.018 3.637-.006 5.498.036 4.96.11 10.117.43 15.443.963 3.406.34 6.887.775 10.424 1.288-6.586 20.927-11.6 44.222-14.742 69.18-20.048 15.2-37.718 31.194-52.55 47.363-2.212-2.805-4.33-5.6-6.327-8.378-12.495-17.386-20.67-34.12-24.063-48.658-3.392-14.538-2.16-26.513 3.442-36.217 5.602-9.704 15.36-16.757 29.644-21.088 9.375-2.843 20.6-4.375 33.23-4.49zm247.168 0c12.63.115 23.855 1.647 33.23 4.49 14.286 4.33 24.04 11.383 29.643 21.087 5.602 9.704 6.835 21.68 3.443 36.217-3.39 14.537-11.57 31.272-24.063 48.658-1.997 2.778-4.113 5.573-6.325 8.38-14.83-16.167-32.495-32.157-52.537-47.355-3.14-24.962-8.16-48.26-14.746-69.19 3.533-.513 7.01-.95 10.413-1.288 5.326-.533 10.483-.853 15.444-.964 1.86-.042 3.693-.054 5.498-.037zm-49.92 5.64c4.97 15.438 9.085 32.472 12.156 50.7-9.716-6.567-19.876-12.932-30.446-19.035-10.565-6.1-21.15-11.713-31.69-16.843 17.32-6.455 34.127-11.407 49.98-14.82zm-147.317.003c15.85 3.414 32.655 8.366 49.97 14.82-10.54 5.13-21.125 10.743-31.69 16.842-10.566 6.1-20.72 12.462-30.434 19.024 3.07-18.223 7.184-35.253 12.154-50.687zm73.653 24.46c15.207 6.708 30.643 14.504 46.03 23.388 15.393 8.888 29.87 18.36 43.285 28.18 1.796 16.527 2.762 33.798 2.762 51.57 0 17.762-.963 35.026-2.758 51.546-13.415 9.818-27.89 19.288-43.278 28.174-15.39 8.885-30.83 16.684-46.04 23.392-15.212-6.708-30.652-14.507-46.042-23.392-15.385-8.883-29.854-18.35-43.264-28.164-1.795-16.523-2.76-33.79-2.76-51.557 0-17.775.965-35.048 2.762-51.577 13.413-9.817 27.885-19.288 43.273-28.172 15.388-8.883 30.824-16.68 46.03-23.386zm1.264 28.116l-53.502 33.017 53.502 33.02 53.502-33.02-53.502-33.018zm-110.76 39.134c-.827 11.698-1.257 23.68-1.257 35.885 0 12.198.43 24.172 1.258 35.864-14.25-11.77-26.943-23.85-37.827-35.873 10.884-12.022 23.577-24.104 37.827-35.876zm219.005.01c14.243 11.77 26.933 23.847 37.813 35.867-10.88 12.02-23.57 24.097-37.813 35.864.826-11.688 1.256-23.66 1.256-35.855 0-12.204-.43-24.18-1.257-35.876zm-173.8 8.394v65.198l56.19 34.677v-65.195l-56.19-34.68zm131.058.034l-56.177 34.67v65.164l56.178-34.67v-65.164zm-226.28 41.84c14.834 16.17 32.502 32.16 52.548 47.36 3.14 24.955 8.156 48.248 14.74 69.175-3.53.51-7.006.947-10.406 1.287-21.304 2.127-39.887.84-54.172-3.49-14.286-4.33-24.04-11.386-29.643-21.09-5.602-9.705-6.835-21.68-3.443-36.217 3.392-14.537 11.568-31.272 24.063-48.658 1.993-2.775 4.107-5.566 6.314-8.367zm319.024.003c2.207 2.8 4.32 5.59 6.313 8.364 12.494 17.385 20.67 34.12 24.062 48.657 3.392 14.537 2.162 26.512-3.44 36.217-5.604 9.704-15.36 16.76-29.646 21.09-14.284 4.33-32.864 5.617-54.168 3.49-3.397-.34-6.868-.775-10.395-1.285 6.585-20.932 11.6-44.23 14.74-69.19 20.04-15.196 37.706-31.182 52.535-47.345zm-73.687 62.483c-3.07 18.226-7.184 35.26-12.154 50.697-15.854-3.413-32.663-8.368-49.984-14.822 10.542-5.132 21.13-10.746 31.7-16.848 10.567-6.1 20.724-12.464 30.44-19.027zm-171.635.01c9.71 6.56 19.862 12.92 30.424 19.017 10.57 6.102 21.16 11.716 31.7 16.848-17.316 6.453-34.12 11.407-49.973 14.82-4.97-15.434-9.08-32.464-12.15-50.685zm86.37.85l.68.42.677-.42h-1.356zm-.56 45.767c23.19 9.76 45.874 17.065 67.294 21.826-1.324 3.32-2.686 6.55-4.094 9.67-8.81 19.513-19.214 34.96-30.108 45.167-10.893 10.206-21.88 15.13-33.085 15.13-11.206 0-22.193-4.924-33.086-15.13-10.893-10.206-21.297-25.654-30.107-45.168-1.408-3.12-2.77-6.352-4.095-9.67 21.416-4.762 44.098-12.066 67.283-21.825z"></path></svg>
                            <p>Operation Centre</p>
                        </Link>
                        <Link href={"/digital-shelf"} data-aos="zoom-in-up"
                            data-aos-offset="100"
                            data-aos-duration="600" className={"w-full lg:w-36 p-5 border border-gray-400 rounded cursor-pointer  hover:bg-orange-400"}>
                            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" t="1569683753031" viewBox="0 0 1024 1024" version="1.1" height="3em" width="3em" xmlns="http://www.w3.org/2000/svg"><defs></defs><path d="M312.1 591.5c3.1 3.1 8.2 3.1 11.3 0l101.8-101.8 86.1 86.2c3.1 3.1 8.2 3.1 11.3 0l226.3-226.5c3.1-3.1 3.1-8.2 0-11.3l-36.8-36.8c-3.1-3.1-8.2-3.1-11.3 0L517 485.3l-86.1-86.2c-3.1-3.1-8.2-3.1-11.3 0L275.3 543.4c-3.1 3.1-3.1 8.2 0 11.3l36.8 36.8z"></path><path d="M904 160H548V96c0-4.4-3.6-8-8-8h-56c-4.4 0-8 3.6-8 8v64H120c-17.7 0-32 14.3-32 32v520c0 17.7 14.3 32 32 32h356.4v32L311.6 884.1c-3.7 2.4-4.7 7.3-2.3 11l30.3 47.2v0.1c2.4 3.7 7.4 4.7 11.1 2.3L512 838.9l161.3 105.8c3.7 2.4 8.7 1.4 11.1-2.3v-0.1l30.3-47.2c2.4-3.7 1.3-8.6-2.3-11L548 776.3V744h356c17.7 0 32-14.3 32-32V192c0-17.7-14.3-32-32-32z m-40 512H160V232h704v440z"></path></svg>
                            <p>Digital Shelf</p>
                        </Link>
                        <Link href={"/parcel-tracking"} data-aos="zoom-in-up"
                            data-aos-offset="100"
                            data-aos-duration="600" className={"w-full lg:w-36 p-5 border border-gray-400 rounded cursor-pointer hover:bg-orange-400"}>
                            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="3em" width="3em" xmlns="http://www.w3.org/2000/svg"><path d="M61.39 25.39C93.9 58.33 115.8 96.55 133.3 134.5c4.9-12 7.3-22.2 18.9-32.3 47 26.5 60.3 43.3 64.4 80.4h66.8c1.8-36 7.6-56.3 36.5-82.81 15.9 12.41 20 26.91 28.1 40.71 8.5-38.9 37.3-81.28 76.7-101.89-52.5-11.56-108.5-.43-153.3 17.54 9.3 6.39 22.7 11.23 26.9 19.5-19 9.79-39.5 42.35-51.2 69.35-14.1-25.1-43.5-53.44-72-67.64 11.5-11.58 23-15.79 34.5-22.89C176.6 36.1 117.5 27 61.39 25.39zm8.85 175.21l-41.25 110H137.8l41.2-110zm134.76 0l41.2 110H483l-41.2-110zm-22 40.6l-32.8 87.4H73v158h110zm18 0v245.4h238v-158H233.8z"></path></svg>
                            <p>Parcel Tracking</p>
                        </Link>
                    </div>
                </div>
            </section>
            {/* meet the leonido E-commerce end */}

            {/* Slide Section --------------------------------------------- */}
            <section className="bg-gray-200 text-gray-800">
                <div data-aos="zoom-in-up"
                    data-aos-offset="100"
                    data-aos-duration="600" className="  container flex mx-auto px-10  py-10 flex-col">
                    <div className="flex flex-col">
                        <p className="text-lg font-sans text-black font-semibold ">Join the  companies growing with us</p>
                        <div className="2px bg-orange-400 h-2 w-28 rounded-sm my-1"></div>
                    </div>
                    <div className="flex flex-rowjustify-center  lg:gap-24  py-10 ">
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
            {/* Slide Section --------------------------------------------- */}

            {/* Footer Section start----------------------------------------------------------------------- */}
            <section>
                <Footer />
            </section>
            {/* Footer Section End----------------------------------------------------------------------- */}
        </>
    )
}
