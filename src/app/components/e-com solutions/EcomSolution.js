import Link from "next/link"


const EcomSolutions = (() => {
    return (
        <section className="bg-white relative py-14 text-gray-800 mb-10">
            <div className="container  py-5 mx-auto flex flex-col  ">
                <div data-aos="zoom-in-up"
                    data-aos-offset="100"
                    data-aos-duration="600" className="w-50 lg:8 ">
                    <p className="text-lg text-black">Integrates with the e-commerce solutions you
                        already work with.<br /> And the ones you want to.</p>
                    <div className="border-b-8 border-orange-400 w-1/6 py-2" />
                </div>
                <div className="py-10 lg:8  lg:px-36 grid grid-cols-1 lg:grid-cols-3">

                    <Link href={"/ecom-solution/marketplace"}
                        data-aos="zoom-in-up"
                        data-aos-offset="100"
                        data-aos-duration="600"
                        className="p-4 bg-white group lg:h-44 grid content-between border border-b-0 border-e-0 border-gray-300 hover:bg-gray-300 cursor-pointer transition-all"
                    >
                        <div className="flex">
                            <svg
                                stroke="currentColor"
                                fill="currentColor"
                                stroke-width="0"
                                viewBox="0 0 24 24"
                                height="2em"
                                width="2em"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path fill="none" d="M0 0h24v24H0V0z"></path>
                                <path
                                    d="M15.55 13c.75 0 1.41-.41 1.75-1.03l3.58-6.49A.996.996 0 0020.01 4H5.21l-.94-2H1v2h2l3.6 7.59-1.35 2.44C4.52 15.37 5.48 17 7 17h12v-2H7l1.1-2h7.45zM6.16 6h12.15l-2.76 5H8.53L6.16 6zM7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"
                                ></path>
                            </svg>
                        </div>
                        <div className="flex justify-between">
                            <div className="text-md text-gray-600 relative w-5/6">
                                <span
                                    className=" transition-transform delay-150 duration-150 transform  group-hover:translate-y-40 fixed"
                                >
                                    MARKETPLACES
                                </span>
                                <span className="uppercase hidden lg:flex absolute bottom-1 transition-transform delay-150 duration-150 translate-y-40 group-hover:translate-y-0 ">
                                    Shops or person showcased on
                                    the same platform.
                                </span>
                            </div>
                            <div className="grid content-end">
                                <svg
                                    stroke="currentColor"
                                    fill="currentColor"
                                    stroke-width="0"
                                    viewBox="0 0 16 16"
                                    height="1.5em"
                                    width="1.5em"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        fill-rule="evenodd"
                                        d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"
                                    ></path>
                                </svg>
                            </div>
                        </div>
                    </Link>

                    <Link href={"/ecom-solution/webstore"} data-aos="zoom-in-up"
                        data-aos-offset="100"
                        data-aos-duration="600" className="p-4 bg-white group lg:h-44 grid content-between  border border-b-0 border-e-0 border-gray-300 hover:bg-gray-300 cursor-pointer ">
                        <div className="flex">
                            <svg height="2em" width="2em" viewBox="0 0 40 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M28.72 20C28.88 18.9 29 17.8 29 16.6667C29 15.5333 28.88 14.4333 28.72 13.3333H35.48C35.8 14.4 36 15.5167 36 16.6667C36 17.8167 35.8 18.9333 35.48 20M25.18 29.2667C26.38 27.4167 27.3 25.4167 27.94 23.3333H33.84C31.9023 26.1138 28.8282 28.22 25.18 29.2667ZM24.68 20H15.32C15.12 18.9 15 17.8 15 16.6667C15 15.5333 15.12 14.4167 15.32 13.3333H24.68C24.86 14.4167 25 15.5333 25 16.6667C25 17.8 24.86 18.9 24.68 20ZM20 29.9333C18.34 27.9333 17 25.7167 16.18 23.3333H23.82C23 25.7167 21.66 27.9333 20 29.9333ZM12 10H6.16C8.07771 7.21202 11.1496 5.10248 14.8 4.06667C13.6 5.91667 12.7 7.91667 12 10ZM6.16 23.3333H12C12.7 25.4167 13.6 27.4167 14.8 29.2667C11.1572 28.2194 8.08969 26.1129 6.16 23.3333ZM4.52 20C4.2 18.9333 4 17.8167 4 16.6667C4 15.5167 4.2 14.4 4.52 13.3333H11.28C11.12 14.4333 11 15.5333 11 16.6667C11 17.8 11.12 18.9 11.28 20M20 3.38333C21.66 5.38333 23 7.61667 23.82 10H16.18C17 7.61667 18.34 5.38333 20 3.38333ZM33.84 10H27.94C27.314 7.93576 26.3871 5.94316 25.18 4.06667C28.86 5.11667 31.92 7.23333 33.84 10ZM20 0C8.94 0 0 7.5 0 16.6667C0 21.0869 2.10714 25.3262 5.85786 28.4518C7.71504 29.9994 9.91982 31.2271 12.3463 32.0647C14.7728 32.9022 17.3736 33.3333 20 33.3333C25.3043 33.3333 30.3914 31.5774 34.1421 28.4518C37.8929 25.3262 40 21.0869 40 16.6667C40 14.478 39.4827 12.3107 38.4776 10.2886C37.4725 8.26652 35.9993 6.4292 34.1421 4.88155C32.285 3.33391 30.0802 2.10625 27.6537 1.26867C25.2272 0.431096 22.6264 0 20 0Z" fill="#464240" />
                            </svg>
                        </div>
                        <div className="flex  justify-between">
                            <div className="text-md text-gray-600 relative w-5/6">
                                <span
                                    className=" transition-transform delay-150 duration-150 transform  group-hover:translate-y-40 fixed"
                                >WEBSTORES</span>
                                <span className="uppercase hidden lg:flex absolute bottom-1 transition-transform delay-150 duration-150 translate-y-40 group-hover:translate-y-0 ">Sell products online without hosting or
                                    managing the entire website process</span>
                            </div>
                            <div className=" grid content-end">
                                <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="1.5em" width="1.5em" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"></path></svg>
                            </div>
                        </div>
                    </Link>

                    <Link href={"/ecom-solution/shipping-carriers"} data-aos="zoom-in-up"
                        data-aos-offset="100"
                        data-aos-duration="600" className="p-4 bg-white group lg:h-44 grid content-between  border border-b-0 border-gray-300 hover:bg-gray-300 cursor-pointer ">
                        <div className="flex">
                            <svg height="2em" width="2em" viewBox="0 0 48 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0 0V2.5H28.5V21.25H19.266C18.597 19.1012 16.278 17.5 13.5 17.5C10.722 17.5 8.403 19.1012 7.734 21.25H6V15H3V23.75H7.734C8.403 25.8988 10.722 27.5 13.5 27.5C16.278 27.5 18.597 25.8988 19.266 23.75H31.734C32.403 25.8988 34.722 27.5 37.5 27.5C40.278 27.5 42.597 25.8988 43.266 23.75H48V13.555L47.9055 13.3588L44.9055 5.85875L44.58 5H31.5V0H0ZM1.5 5V7.5H15V5H1.5ZM31.5 7.5H42.4215L45 13.9062V21.25H43.266C42.597 19.1012 40.278 17.5 37.5 17.5C34.722 17.5 32.403 19.1012 31.734 21.25H31.5V7.5ZM3 10V12.5H12V10H3ZM13.5 20C15.1755 20 16.5 21.1038 16.5 22.5C16.5 23.8962 15.1755 25 13.5 25C11.8245 25 10.5 23.8962 10.5 22.5C10.5 21.1038 11.8245 20 13.5 20ZM37.5 20C39.1755 20 40.5 21.1038 40.5 22.5C40.5 23.8962 39.1755 25 37.5 25C35.8245 25 34.5 23.8962 34.5 22.5C34.5 21.1038 35.8245 20 37.5 20Z" fill="#464240" />
                            </svg>
                        </div>
                        <div className="flex  justify-between">
                            <div className="text-md text-gray-600 relative w-5/6">
                                <span
                                    className=" transition-transform delay-150 duration-150 transform  group-hover:translate-y-40 fixed"
                                >SHIPPING CARRIERS</span>
                                <span className="uppercase hidden lg:flex absolute bottom-1 transition-transform delay-150 duration-150 translate-y-40 group-hover:translate-y-0 ">The services that deliver your
                                    customers orders</span>
                            </div>
                            <div className=" grid content-end">
                                <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="1.5em" width="1.5em" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"></path></svg>
                            </div>
                        </div>
                    </Link>

                    <Link href={"/ecom-solution/accounting"} data-aos="zoom-in-up"
                        data-aos-offset="100"
                        data-aos-duration="600" className="p-4 group bg-white group lg:h-44 grid content-between  border  border-gray-300 hover:bg-gray-300 cursor-pointer ">
                        <div className="flex">
                            <svg height="2em" width="2em" viewBox="0 0 51 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M24.9918 4C36.498 4 45.8251 13.3271 45.8251 24.8333C45.8251 36.3396 36.498 45.6667 24.9918 45.6667C13.4855 45.6667 4.15845 36.3396 4.15845 24.8333C4.15845 13.3271 13.4855 4 24.9918 4ZM22.9084 8.29583C18.7058 8.83059 14.8644 10.9456 12.1651 14.2109C9.46579 17.4762 8.11111 21.6468 8.37641 25.8751C8.6417 30.1033 10.5071 34.0719 13.5933 36.9742C16.6796 39.8765 20.7552 41.4948 24.9918 41.5C29.0514 41.4999 32.9714 40.0184 36.0163 37.3333C39.0611 34.6483 41.0214 30.9444 41.5293 26.9167H24.9918C24.4392 26.9167 23.9093 26.6972 23.5186 26.3065C23.1279 25.9158 22.9084 25.3859 22.9084 24.8333V8.29583ZM27.0751 8.29583V22.75H41.5293C41.0656 19.0783 39.3936 15.6653 36.7767 13.0484C34.1598 10.4315 30.7468 8.75955 27.0751 8.29583Z" fill="#464240" />
                            </svg>
                        </div>
                        <div className="flex  justify-between ">
                            <div className="text-md text-gray-600 w-5/6">
                                <span
                                    className=" transition-transform delay-150 duration-150 transform  group-hover:translate-y-40 fixed group-hover:hidden flex "
                                >ERP & ACCOUNTING</span>
                                <span className="uppercase bottom-1 transition-transform delay-150 duration-150 translate-y-40 group-hover:translate-y-0 group-hover:flex hidden ">ERP stands for enterprise resource
                                    planning – which is a type of
                                    business management software</span>
                            </div>
                            <div className=" grid content-end">
                                <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="1.5em" width="1.5em" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"></path></svg>
                            </div>
                        </div>
                    </Link>

                    <Link href={"/ecom-solution/point-of-sale"} data-aos="zoom-in-up"
                        data-aos-offset="100"
                        data-aos-duration="600" className="p-4 group bg-white group lg:h-44 grid content-between  border  border-gray-300 hover:bg-gray-300 cursor-pointer ">
                        <div className="flex">
                            <svg height="2em" width="2em" viewBox="0 0 40 37" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M30 13.3333H12V10H30V13.3333ZM10 10H6V13.3333H10V10ZM10 5H6V8.33333H10V5ZM16 5H12V8.33333H16V5ZM22 26.6667V30H24C25.1 30 26 30.75 26 31.6667H40V35H26C26 35.9167 25.1 36.6667 24 36.6667H16C14.9 36.6667 14 35.9167 14 35H0V31.6667H14C14 30.75 14.9 30 16 30H18V26.6667H4C1.78 26.6667 0 25.1833 0 23.3333V3.33333C0 2.44928 0.421427 1.60143 1.17157 0.976311C1.92172 0.351189 2.93913 0 4 0H36C38.22 0 40 1.48333 40 3.33333V23.3333C40 25.1833 38.22 26.6667 36 26.6667H22ZM36 23.3333V3.33333H4V23.3333H36ZM18 8.33333H34V5H18V8.33333ZM6 18.3333H18V15H6V18.3333ZM22 21.6667H34V18.3333H22V21.6667Z" fill="#464240" />
                            </svg>
                        </div>
                        <div className="flex  justify-between ">
                            <div className="text-md text-gray-600 w-5/6">
                                <span
                                    className=" transition-transform delay-150 duration-150 transform  group-hover:translate-y-40 fixed group-hover:hidden flex "
                                >POINT OF SALE SYSTEMS</span>
                                <span className="uppercase bottom-1 transition-transform delay-150 duration-150 translate-y-40 group-hover:translate-y-0 group-hover:flex hidden ">Software and payment services
                                    merchants use to make sales in
                                    person</span>
                            </div>
                            <div className=" grid content-end">
                                <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="1.5em" width="1.5em" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"></path></svg>
                            </div>
                        </div>
                    </Link>

                    <Link href={"/ecom-solution/social-commerce"} data-aos="zoom-in-up"
                        data-aos-offset="100"
                        data-aos-duration="600" className="p-4 group bg-white group lg:h-44 grid content-between  border  border-gray-300 hover:bg-gray-300 cursor-pointer ">
                        <div className="flex">
                            <svg height="1.5em" width="1.5em" viewBox="0 0 42 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M36.5167 12.3457V19.3763M40.2202 18.1082L36.4757 19.4043V29.661C36.5097 29.9838 36.4013 30.3056 36.1742 30.5556C35.9472 30.8057 35.6202 30.9635 35.2651 30.9944C34.91 31.0253 34.556 30.9268 34.2809 30.7204C34.0058 30.5141 33.8321 30.2169 33.7981 29.8942C33.7873 29.8168 33.7873 29.7384 33.7981 29.661V29.0829C28.2686 25.8119 22.0369 23.6473 15.5165 22.733L15.9166 23.8613C15.9768 24.086 15.943 24.3231 15.8216 24.5264C15.7003 24.7298 15.5001 24.8849 15.26 24.9616C15.1683 24.9751 15.0748 24.9751 14.9831 24.9616H14.347L15.6704 28.9897C15.7301 29.2156 15.6948 29.4537 15.5714 29.6572C15.4481 29.8607 15.2456 30.0151 15.0036 30.09C14.9116 30.1001 14.8186 30.1001 14.7266 30.09H10.5717C10.3702 30.0926 10.1734 30.0346 10.0119 29.925C9.85047 29.8154 9.73347 29.6603 9.67915 29.4839L7.30932 22.2668H5.05234C4.50816 22.2668 3.98628 22.0704 3.60149 21.7206C3.21671 21.3709 3.00053 20.8966 3.00053 20.402V19.5441C2.48525 19.5567 1.98547 19.3832 1.61056 19.0617C1.23564 18.7401 1.01612 18.2967 1.00003 17.8284V13.8656C0.997287 13.3948 1.19971 12.9423 1.56305 12.6068C1.92639 12.2713 2.42108 12.0802 2.93898 12.0753V11.2454C2.93898 10.7508 3.15515 10.2765 3.53994 9.92678C3.92473 9.57705 4.44661 9.38057 4.99078 9.38057H10.9718C19.179 9.38057 28.1967 6.14502 33.8289 2.71366V2.0796C33.8694 1.78163 34.0285 1.50742 34.276 1.30858C34.5235 1.10975 34.8424 1 35.1728 1C35.5031 1 35.8221 1.10975 36.0696 1.30858C36.3171 1.50742 36.4761 1.78163 36.5167 2.0796V12.3364L40.2612 13.6325C40.4792 13.711 40.6661 13.8472 40.7978 14.0234C40.9295 14.1997 40.9999 14.4078 40.9999 14.6209V17.0918C41.0031 17.314 40.9297 17.5316 40.7898 17.7139C40.65 17.8962 40.4508 18.0341 40.2202 18.1082Z" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M7.32959 22.2668C10.0721 22.218 12.815 22.3489 15.5368 22.6584" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <div className="flex  justify-between ">
                            <div className="text-md text-gray-600 w-5/6">
                                <span
                                    className=" transition-transform delay-150 duration-150 transform  group-hover:translate-y-40 fixed group-hover:hidden flex "
                                >SOCIALCOMMERCE</span>
                                <span className="uppercase bottom-1 transition-transform delay-150 duration-150 translate-y-40 group-hover:translate-y-0 group-hover:flex hidden ">Selling products and services directly
                                    through social media</span>
                            </div>
                            <div className=" grid content-end">
                                <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="1.5em" width="1.5em" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"></path></svg>
                            </div>
                        </div>
                    </Link>
                </div>

            </div>
        </section>
    )

})

export default EcomSolutions