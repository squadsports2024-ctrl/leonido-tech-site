'use client'
import { useEffect } from "react";

import Banner from "../../assets/img/e-solutionBanners/PointOfSale.png";
import PointOffSaleAdd from "../../assets/img/e-solutionBanners/PointOffSaleAdd.png";

import Image from "next/image";
import AOS from 'aos';
import 'aos/dist/aos.css';
import Footer from "@/app/components/footer";


export default function PontOfSale() {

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
                        <div className="absolute inset-0 bg-gray-900  opacity-70 "></div>
                        <div className="text-white absolute inset-0 flex items-center justify-center flex-col ">
                            <h1 className="text-4xl font-bold">Point Of Sale</h1>
                            <p className="text-lg font-normal text-center lg:w-1/4 py-5">A set of devices, software and payment services
                                merchants use to make sales in person</p>
                        </div>
                    </div>

                </div>

            </section>
            {/* // -hero End----------------------------------------------------------------------------- */}


            {/* All order Procsse Section start -------------------------------------------------------------------------------- */}
            <section>
                <div className="container px-20 mx-auto">
                    <div data-aos="fade-left"
                        data-aos-offset="100"
                        data-aos-duration="600" className="py-20">
                        <h1 className="capitalize text-blue-400 text-xl ">POINT OF SALE SYSTEMS</h1>
                        <p className="text-black font-light py-2">A POS system, or point-of-sale system, is a set of devices, software and payment services merchants use to make sales in person</p>

                        <Image alt="PointOffSaleAdd " src={PointOffSaleAdd} loading="lazy" />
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
