'use client'
import React from 'react';
import AllOrder from '../assets/img/digital-marketing/webDev.png';
import BussinessGrouth from '../assets/img/digital-marketing/bussinessGrouth.png';
import Thumline from '../assets/img/digital-marketing/UserSystem.png';
import Youtube from '../assets/img/digital-marketing/Youtube.png';
import Instagram from '../assets/img/digital-marketing/Instagram.png';
import whatsapp from '../assets/img/digital-marketing/whatsapp.png';
import Leading from '../assets/img/digital-marketing/Leading.png';
import Highest from '../assets/img/digital-marketing/Highests.png';
import bulp from '../assets/img/digital-marketing/bulp.png';
import Image from "next/image";
import Link from "next/link";
import Footer from "../components/footer";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from "react";
import { BannerSkeltonSvg, BannerSvg } from "../assets/svg";
import ServiceCard from '../components/Card';

export default function DigitalMarketing() {

    useEffect(() => {
        AOS.init({
            duration: 800,
            once: true,
        })
    }, []);

    const services = [
        {
            title: 'Search Engine Optimization',
            description: 'We help you improve your Google ranking and increase your organic (non-paid) website traffic. SEO is more than just incorporating keywords and we can help to optimize all elements.',
        },
        {
            title: 'Search Engine Advertising',
            description: 'Search engine advertising, also known as pay-per-click advertising, helps you reach new customers and guarantees a consistent traffic flow to your website.',
        },
        {
            title: 'Web Development & Design',
            description: 'Websites are the essence of your online presence. We will create a functional website that is customized for your business and drives results. All of our websites include SEO, and lead generation tools....',
        },
        {
            title: 'Social Media Marketing',
            description: 'We help you with social media management and advertising to help you grow your business and reach new clients.',
        },
        {
            title: 'Content Marketing',
            description: 'Content marketing helps you increase online visibility, traffic and brand awareness. We offer effective SEO-copywriting that resonates with your target audience.',
        },
        {
            title: 'Digital Marketing Strategy',
            description: 'Get your own digital marketing strategy built from scratch. Schedule a free consultation to get started.',
        },
    ];

    return (
        <>
            {/* // -hero start----------------------------------------------------------------------------- */}
            <section className="bg-white text-gray-800 ">
                <div className=" text-black mx-auto my-10  relative bg-gradient-to-r from-blue-50 to-indigo-300 overflow-hidden">
                    <div className="py-36 px-5 lg:p-48 flex relative">
                        <div className="w-full lg:w1/2">
                            <div className="w-[599px]">
                                <span className="text-zinc-800 text-[70px] font-extrabold font-['Nunito'] leading-[77.35px]">Digital </span>
                                <span className="text-indigo-600 text-[70px] font-extrabold font-['Nunito'] leading-[77.35px]">marketing</span>
                                <span className="text-zinc-800 text-[70px] font-extrabold font-['Nunito'] leading-[77.35px]"> </span>
                            </div>
                            <div className="w-[593px] text-black text-[22px] font-normal font-['Poppins']">Grow Your Client Base With Data-Driven and Targeted Strategies</div>
                            <div className="flex gap-3 my-5">
                                <Link href={"#"} className="px-5 py-2 bg-black text-white rounded-md">
                                    Our Services
                                </Link>
                                <Link href={"#"} className="px-5 py-2 border border-gray-300" >Get Started</Link>
                            </div>
                        </div>
                        <div className="w-1/2 hidden lg:flex">
                            <div className="h-[60rem] absolute  w-[60rem] rounded-full bg-white py-10 bottom-[2rem] -right-24">
                                {/* <Image src={Banner} width={1700} height={1700} alt="Banner Image" /> */}
                                <BannerSvg style={{ fontSize: 1400 }} className={"absolute -top-10 right-52 z-10"} />
                                <BannerSkeltonSvg style={{ fontSize: 600 }} className={"absolute -bottom-10 right-56"} />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* // -hero End----------------------------------------------------------------------------- */}

            <section id="features" className="bg-white z-10 relative text-gray-800  pt-10 ">

                <div data-aos="fade-left"
                    data-aos-offset="100"
                    data-aos-duration="600" className="container py-5 mx-auto flex flex-col ">
                    <div className="w-full flex flex-col lg:flex-row">
                        <div className="lg:w-1/2 py-5 px-5 lg:px-14 flex justify justify-center flex-col">
                            <h4 className="text-2xl py-5 ">DIGITAL MARKETING & WEB DEVELOPMENT
                                AGENCY</h4>
                            <p className="text-md py-2 ">Worldwide we help businesses gain more leads and brand awareness
                                by reassessing and improving their online presence. We provide unique
                                web design combined with an extensive search engine optimization,
                                online advertising and Content strategy to ensure business growth.</p>
                        </div>
                        <div className="lg:w-1/2 px-5 lg:px-16">
                            <Image loading="lazy" className={"rounded"} src={AllOrder} alt="All Orders" />
                        </div>
                    </div>
                </div>
                <div data-aos="fade-right"
                    data-aos-offset="100"
                    data-aos-duration="600" className="container py-5 mx-auto flex flex-col ">
                    <div className="w-full flex flex-col lg:flex-row ">
                        <div className=" w-full hidden lg:flex lg:w-1/2 px-16 ">
                            <Image loading="lazy" className={"rounded"} src={BussinessGrouth} alt="All Orders" />
                        </div>
                        <div className="w-full lg:w-1/2 py-5 px-5 lg:px-14 flex justify justify-center flex-col">
                            <h4 className="text-2xl py-5 ">How Digital Marketing Services Drive
                                Business Growth</h4>
                            <p className="text-md py-2 ">Engage Your Target Customers at the Right Time on the Right Platform</p>
                            <p className="text-md py-2 ">Digital marketing services provide businesses of all sizes with an opportunity
                                to market their brand 24/7 at a low cost. From startups to medium-sized
                                enterprises to multiple-location companies, a digital marketing company
                                helps you expand your niche market reach to offer goods and services to
                                your target customers, irrespective of time differences or location.</p>
                            <p className="text-md py-2 ">Hiring an internet marketing agency is one of the best ways to reach your
                                prospects while maintaining a robust relationship with your existing clients.
                                As long as your business has a strong digital presence, your customers will
                                always find you.</p>
                        </div>
                        <div className=" w-full flex lg:hidden lg:w-1/2 px-5 lg:px-16 ">
                            <Image loading="lazy" className={"rounded"} src={BussinessGrouth} alt="All Orders" />
                        </div>
                    </div>
                </div>

                <div className="container text-black mx-auto border border-gray-200 rounded-lg shadow-md mb-10">
                    <div className="container py-24 mx-auto flex flex-col px-5 ">
                        <div className="w-50 lg:px-18  mb-14 text-center">
                            <h3 className="text-2xl text-black font-semibold">DIGITAL MARKETING <span className='text-indigo-800'>SERVICES</span> </h3>
                            <h3 className="text-lg py-5 text-gray-600 font-semibold">Our full-service digital marketing agency offers affordable and effective digital marketing plans. We<br />
                                work to deliver improved rankings, increased traffic and, in turn, more business.</h3>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-10 mx-28">
                            {services.map((service, index) => (
                                <ServiceCard key={index} title={service.title} description={service.description} />
                            ))}
                        </div>
                    </div>
                </div>

                <div className=" text-black mx-auto flex flex-col lg:flex-col py-20 bg-indigo-300 relative z-10 overflow-hidden">
                    <h1 className='text-center text-3xl font-medium py-2'>Why Should You Choose Us ?</h1>
                    <div className=" text-black container mx-auto flex flex-col lg:flex-row w-full ">
                        <div className='relative  ms-20 px-20 '>
                            <Image loading="lazy" data-aos="fade-up"
                                data-aos-offset="100"
                                data-aos-duration="500" src={Thumline} width={1000} alt="User Image" className='pt-10' />
                            <Image loading="lazy" data-aos="fade-up"
                                data-aos-offset="100"
                                data-aos-duration="500" src={Youtube} alt="User Image" className='absolute bottom-14 left-20 z-20' width={100} height={500} />
                            <Image loading="lazy" data-aos="fade-up"
                                data-aos-offset="100"
                                data-aos-duration="500" src={Instagram} alt="User Image" className='absolute top-10 right-16' width={100} height={500} />
                            <Image loading="lazy" data-aos="fade-up"
                                data-aos-offset="100"
                                data-aos-duration="500" src={whatsapp} alt="User Image" className='absolute top-2 left-0 ' width={100} height={500} />


                        </div>
                        <div data-aos="fade-up"
                            data-aos-offset="100"
                            data-aos-duration="600" className="flex flex-col justify-center py-10 overflow-hidden">
                            <div className=' relative left-28'>
                                <div className='w-2/3 p-5 mb-4 flex flex-row bg-white rounded-lg'>
                                    <div className='w-1/6 flex justify-center my-auto'>
                                        <Image src={Leading} alt='Leading Digital' />
                                    </div>
                                    <div className='w-5/6'>
                                        <h2 className='text-xl text-black font-medium pb-3'>Leading Digital Marketing Agency</h2>
                                        <p className='text-gray-600 font-medium'>As a digital  marketing agency, we are pride of
                                            ourselves on our ability to help our clients achieve
                                            their marketing goals through a range of services,
                                            including search engine optimization, PPC advertising</p>
                                    </div>
                                </div>
                                <div className='w-2/3 p-5 mb-4 flex flex-row bg-white rounded-lg'>
                                    <div className='w-1/6 flex justify-center my-auto'>
                                        <Image src={Highest} alt='Leading Digital' />

                                    </div>
                                    <div className='w-5/6'>
                                        <h2 className='text-xl text-black font-medium pb-3'>Highest Success Rates</h2>
                                        <p className='text-gray-600 font-medium'>Our clients appreciate the personalized attention
                                            and strategic insights we provide, as well as our
                                            ability to stay ahead of the latest trends and best
                                            practices in digital marketing. They value the
                                            transparency </p>
                                    </div>
                                </div>
                                <div className='w-2/3 p-5 mb-4 flex flex-row bg-white rounded-lg'>
                                    <div className='w-1/6 flex justify-center my-auto'>
                                        <Image src={bulp} alt='Leading Digital' />

                                    </div>
                                    <div className='w-5/6'>
                                        <h2 className='text-xl text-black font-medium pb-3'>Innovative Marketing Solutions</h2>
                                        <p className='text-gray-600 font-medium'>We offer innovative marketing solutions tailered to
                                            meet our clients specific needs. Our team stays
                                            Updated with the latest trends in digital marketing
                                            to ensure that our clients recieve the the best
                                            possible results</p>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                    <div className="absolute -top-52 left-60 rounded-full border-t border-solid bg-white opacity-25 w-80 h-80 py-5" />
                    <div className="absolute -bottom-28 -left-20 rounded-full border-t border-solid bg-white opacity-25 w-96 h-96 py-5" />
                    <div className="absolute overflow-hidden bottom-60 -right-32 rounded-full border-t border-solid bg-white opacity-25 w-96 h-96 py-5" />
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
