// import SwiperCore, { Pagination } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import Link from 'next/link';
import Image from 'next/image';

// Install Swiper modules
import { Pagination } from 'swiper/modules';
import "swiper/css";
import 'swiper/css/pagination';
// SwiperCore.use([Pagination]);

const Slide = ({ title, description, link, image, svgComponent }) => (
  <SwiperSlide>
    <div className="text-black mx-auto">
      <div className="flex">
        <div className="w-full flex flex-col lg:px-32 my-auto py-5 lg:w-1/2">
          <h2 className="text-3xl text-center lg:text-left lg:text-5xl font-normal" data-aos="zoom-in-up" data-aos-offset="100" data-aos-duration="600">
            {title}
          </h2>
          <p className="my-5 text-center lg:text-left text-lg text-gray-500" data-aos="zoom-in-up" data-aos-offset="100" data-aos-duration="600">
            {description}
          </p>
          <div className="flex justify-center lg:justify-start lg:left" data-aos="zoom-in-up" data-aos-offset="100" data-aos-duration="600">
            <Link href={link} className="bg-indigo-50 px-5 py-3 rounded hover:bg-indigo-800 hover:text-white">
              Explore Us
            </Link>
          </div>
        </div>
        <div className="w-1/2 hidden lg:flex rounded-e-2xl rounded-md rounded-tl-[20rem] bg-gray-200 lg:px-20 justify-end">
          {svgComponent && svgComponent()}
          {image && <Image loading="lazy" src={image} alt="Hero Section Image" />}
        </div>
      </div>
    </div>
  </SwiperSlide>
);

export default Slide