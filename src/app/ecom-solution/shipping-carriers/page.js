'use client'
import { useEffect } from "react";

import Banner from "../../assets/img/e-solutionBanners/ShippingCarriers.png";
import ShippingCarriAdd from "../../assets/img/e-solutionBanners/ShippingCarriAdd.png";

import Image from "next/image";
import AOS from 'aos';
import 'aos/dist/aos.css';
import Footer from "@/app/components/footer";


export default function ShippingCarriers() {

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
                        <div className="absolute inset-0 bg-gray-900 opacity-70 "></div>
                        <div className="text-white absolute inset-0 flex items-center justify-center flex-col ">
                            <h1 className="text-4xl font-bold">Shipping Carriers</h1>
                            <p className="text-lg font-normal text-center lg:w-1/4 py-5">A company that provides a service to deliver goods
                                on behalf of another company to customers</p>
                        </div>
                    </div>

                </div>

            </section>
            {/* // -hero End----------------------------------------------------------------------------- */}


            {/* All order Procsse Section start -------------------------------------------------------------------------------- */}
            <section className="flex bg-white">
                <div className="container px-20 mx-auto">
                    <div data-aos="fade-left"
                        data-aos-offset="100"
                        data-aos-duration="600" className="py-20">
                        <h1 className="capitalize text-blue-400 text-xl ">Shipping Carriers</h1>
                        <p className="text-black font-light py-2">Shipping carriers are the services that deliver your customers orders. Most shipping carriers let you drop off packages
                            to them</p>

                        <Image alt="ShippingCarriAdd " src={ShippingCarriAdd} loading="lazy" />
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
