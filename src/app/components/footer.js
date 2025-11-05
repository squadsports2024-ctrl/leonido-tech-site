import Link from 'next/link';


const Footer = () => {
    return (
        <section>
            <div className="bg-gray-200 px-5 lg:px-0 pt-10 text-gray-700  rounded-md">
                <div className="container  py-5 mx-auto flex flex-col    rounded-sm ">
                    <div data-aos="zoom-in-up"
                        data-aos-offset="10"
                        data-aos-duration="600" className="grid grid-cols-2 lg:grid-cols-6 gap-10 ">
                        <div >
                            <p className="text-gray-800 text-lg font-['Poppins'] my-3 font-semibold uppercase ">Solutions</p>
                            <ul className="flex flex-col text font-medium">
                                <li className="py-1"><Link href={"#"} className="text-sm hover:text-orange-600 ">E Commerce Shop Website</Link></li>
                                <li className="py-1"><Link href={"#"} className="text-sm hover:text-orange-600">Order Fullfillment Integration</Link></li>
                                <li className="py-1"><Link href={"#"} className="text-sm hover:text-orange-600">Digital Marketing</Link></li>
                                <li className="py-1"><Link href={"#"} className="text-sm hover:text-orange-600">Complete E-Commerce Enabler</Link></li>
                            </ul>
                        </div>
                        <div >
                            <p className="text-gray-800 text-lg font-semibold font-['Poppins'] my-3 uppercase ">Products</p>
                            <ul className="flex flex-col font-medium">
                                <li className="py-1"><Link href={"#"} className="text-sm hover:text-orange-600">Order Management</Link></li>
                                <li className="py-1"><Link href={"#"} className="text-sm hover:text-orange-600">Warehouse Management</Link></li>
                                <li className="py-1"><Link href={"#"} className="text-sm hover:text-orange-600">Control Tower</Link></li>
                                <li className="py-1"><Link href={"#"} className="text-sm hover:text-orange-600">Operation Experience</Link></li>
                                <li className="py-1"><Link href={"#"} className="text-sm hover:text-orange-600">Digital Shelf</Link></li>
                                <li className="py-1"><Link href={"#"} className="text-sm hover:text-orange-600">Parcel Tracking</Link></li>
                            </ul>
                        </div>
                        <div >
                            <p className="text-gray-800 text-lg font-semibold font-['Poppins'] my-3 uppercase ">Integrations</p>
                            <ul className="flex flex-col font-medium">

                                <li className="py-1"><Link href={"#"} className="text-sm hover:text-orange-600">Marketplaces</Link></li>
                                <li className="py-1"><Link href={"#"} className="text-sm hover:text-orange-600">Webstores</Link></li>
                                <li className="py-1"><Link href={"#"} className="text-sm hover:text-orange-600">Shipping Carriers</Link></li>
                                <li className="py-1"><Link href={"#"} className="text-sm hover:text-orange-600">ERP & Accounting</Link></li>
                                <li className="py-1"><Link href={"#"} className="text-sm hover:text-orange-600">Point of Sales System</Link></li>
                                <li className="py-1"><Link href={"#"} className="text-sm hover:text-orange-600">Social Commerce</Link></li>
                            </ul>
                        </div>
                        <div >
                            <p className="text-gray-800 text-lg font-semibold font-['Poppins'] my-3 uppercase ">Resources</p>
                            <ul className="flex flex-col font-medium">
                                <li className="py-1"><Link href={"#"} className="text-sm hover:text-orange-600 ">Industry Guides</Link></li>
                                <li className="py-1"><Link href={"#"} className="text-sm hover:text-orange-600 ">Blogs</Link></li>
                                <li className="py-1"><Link href={"#"} className="text-sm hover:text-orange-600 ">Case Studies</Link></li>
                                <li className="py-1"><Link href={"#"} className="text-sm hover:text-orange-600 ">Webinars</Link></li>
                                <li className="py-1"><Link href={"#"} className="text-sm hover:text-orange-600 ">Product Updates</Link></li>
                                <li className="py-1"><Link href={"#"} className="text-sm hover:text-orange-600 ">Product Releases</Link></li>
                            </ul>
                        </div>
                        <div >
                            <p className="text-gray-800 text-lg font-semibold font-['Poppins'] my-3 uppercase ">Company</p>
                            <ul className="flex flex-col font-medium">
                                <li className="py-1"><Link href={"#"} className="text-sm hover:text-orange-600">About Us</Link></li>
                                <li className="py-1"><Link href={"#"} className="text-sm hover:text-orange-600">Leadership</Link></li>
                                <li className="py-1"><Link href={"#"} className="text-sm hover:text-orange-600">Carriers</Link></li>
                                <li className="py-1"><Link href={"#"} className="text-sm hover:text-orange-600">Contact Us</Link></li>
                            </ul>
                        </div>

                        <div className='my-auto '>
                            <p className="text-gray-800 text-lg font-semibold font-['Poppins'] ">FIND US ON</p>
                            <ul className='lg:flex flex flex-row font-bold justify-center text-indigo-950' >
                                <li className='pr-5'>
                                    <Link className='px-3 py-1 rounded hover:text-orange-500 ' href="#"><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="2em" width="2em" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"></path></svg></Link>
                                </li>
                                <li className='pr-5'>
                                    <Link className='px-3 py-1 hover:text-orange-500 ' href="#"><svg className='hover:fill-orange-400' stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 1024 1024" height="2em" width="2em" xmlns="http://www.w3.org/2000/svg"><path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm215.3 337.7c.3 4.7.3 9.6.3 14.4 0 146.8-111.8 315.9-316.1 315.9-63 0-121.4-18.3-170.6-49.8 9 1 17.6 1.4 26.8 1.4 52 0 99.8-17.6 137.9-47.4-48.8-1-89.8-33-103.8-77 17.1 2.5 32.5 2.5 50.1-2a111 111 0 0 1-88.9-109v-1.4c14.7 8.3 32 13.4 50.1 14.1a111.13 111.13 0 0 1-49.5-92.4c0-20.7 5.4-39.6 15.1-56a315.28 315.28 0 0 0 229 116.1C492 353.1 548.4 292 616.2 292c32 0 60.8 13.4 81.1 35 25.1-4.7 49.1-14.1 70.5-26.7-8.3 25.7-25.7 47.4-48.8 61.1 22.4-2.4 44-8.6 64-17.3-15.1 22.2-34 41.9-55.7 57.6z"></path></svg></Link>
                                </li>
                                <li className='pr-5'>
                                    <Link className='px-3 py-1 hover:text-orange-500' href="#"><svg stroke="currentColor" fill="currentColor" strokeWidth="0" role="img" viewBox="0 0 24 24" height="2em" width="2em" xmlns="http://www.w3.org/2000/svg"><title></title><path d="M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228s6.228-2.796 6.228-6.228S15.432 5.772 12 5.772zM9.684 15.54V8.46L15.816 12l-6.132 3.54z"></path></svg></Link>
                                </li>
                                <li className='pr-5'>
                                    <Link className='px-3 py-1 hover:text-orange-500' href="#"><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 1024 1024" height="2em" width="2em" xmlns="http://www.w3.org/2000/svg"><path d="M880 112H144c-17.7 0-32 14.3-32 32v736c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V144c0-17.7-14.3-32-32-32zM349.3 793.7H230.6V411.9h118.7v381.8zm-59.3-434a68.8 68.8 0 1 1 68.8-68.8c-.1 38-30.9 68.8-68.8 68.8zm503.7 434H675.1V608c0-44.3-.8-101.2-61.7-101.2-61.7 0-71.2 48.2-71.2 98v188.9H423.7V411.9h113.8v52.2h1.6c15.8-30 54.5-61.7 112.3-61.7 120.2 0 142.3 79.1 142.3 181.9v209.4z"></path></svg></Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className=' w-full py-[0.5px] my-5 bg-gray-400' />
                    <div className='flex justify-center lg:justify-between text-sm text-gray-800 font-semibold'>
                        <p>&copy; 2023 Leonido Technologies Pvt Ltd,All Rights Reserved</p>
                        <div className='text-sm' >
                            <Link href={"#"} className='px-2'>Cookie Policy</Link>
                            <Link href={"#"} className='px-2'>Data Protection Policy</Link>
                            <Link href={"#"} className='px-2'>Terms of Use</Link>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}

export default Footer;