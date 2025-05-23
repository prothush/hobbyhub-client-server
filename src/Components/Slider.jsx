import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import { Link } from 'react-router';
import sliderOne from '../assets/slide1.jpg'
import sliderTwo from '../assets/slide2.jpg'
import sliderThree from '../assets/slide3.jpg'


const Slider = () => {
  return (
    <div className="w-11/12 mx-auto h-[80vh]">
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 3500 }}
        loop={true}
        className="w-full h-full"
      >
        <SwiperSlide>
          <div
            className="relative w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: `url(${sliderOne})`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40 flex items-center justify-center">
              <div className="text-center text-white space-y-5 px-5 max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-bold">
                  Join the Community of Passionate Hobbyists
                </h2>
                <p className="text-lg md:text-xl">
                  Find people who share your passion and build lasting connections.
                </p>
                <Link to="/allgroups" className="btn btn-primary btn-wide">
                  Explore All Groups
                </Link>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div
            className="relative w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: `url(${sliderTwo})`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40 flex items-center justify-center">
              <div className="text-center text-white space-y-5 px-5 max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-bold">
                  Create Your Own Group and Share What You Love
                </h2>
                <p className="text-lg md:text-xl">
                  Start a club, invite members, and lead exciting meetups.
                </p>
                <Link to="/allgroups" className="btn btn-primary btn-wide">
                  Explore All Groups
                </Link>
              </div>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div
            className="relative w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: `url(${sliderThree})`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40 flex items-center justify-center">
              <div className="text-center text-white space-y-5 px-5 max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-bold">
                  Explore Local Events & Meet Like-Minded People
                </h2>
                <p className="text-lg md:text-xl">
                  Attend events tailored to your interests and hobbies.
                </p>
                <Link to="/allgroups" className="btn btn-primary btn-wide">
                  Explore All Groups
                </Link>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Slider;
