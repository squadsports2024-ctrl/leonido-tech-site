'use client'
import { useEffect } from "react";

import Banner from "../../assets/img/e-solutionBanners/ErpAccounting.png";
import AccountAdd from "../../assets/img/e-solutionBanners/Erp-AccountAdd.png";

import Image from "next/image";
import AOS from 'aos';
import 'aos/dist/aos.css';
import Footer from "@/app/components/footer";


export default function ErpAccounting() {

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
                        <div className="absolute inset-0 bg-gray-900  opacity-70"></div>
                        <div className="text-white absolute inset-0 flex items-center justify-center flex-col ">
                            <h1 className="text-4xl font-bold">ERP & Accountong</h1>
                            <p className="text-lg font-normal text-center lg:w-1/4 py-5">ERP stands for enterprise resource planning
                                which is a type of business management
                                software</p>
                        </div>
                    </div>

                </div>

            </section>
            {/* // -hero End----------------------------------------------------------------------------- */}

            <section>
                <div className="container px-20 mx-auto">
                    <div data-aos="fade-left"
                        data-aos-offset="100"
                        data-aos-duration="600" className="py-20">
                        <h1 className="capitalize text-blue-400 text-xl ">ERP & ACCOUNTING</h1>
                        <p className="text-black font-light py-2">ERP stands for enterprise resource planning – which is a type of business management software. ERP finance modules offer many
                            of the same features as accounting software, such as tools for accounts receivable and payable, general ledger, expense management,
                            reporting and analysis</p>

                        <Image alt="Accounting " src={AccountAdd} />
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
