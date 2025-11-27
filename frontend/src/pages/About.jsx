import React from 'react'
import { assets } from '../assets/assets_frontend/assets'

const About = () => {
  return (
    <div>

      <div className='text-center text-2xl pt-10 text-gray-500'>
        <p>ABOUT <span className='text-gray-700 font-medium'>US</span></p>
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-12'>
        <img className='w-full md:max-w-[360px] rounded-lg' src={assets.about_image} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
          <p>Welcome To BookMyDoc. Your Trusted Partner In Managing Your HealthCard Needs Conveniently And Efficiently. At BookMyDoc, We Understand The Challenges Individuals Face When It Comes To Scheduling Doctor Appointments And Managing Their Health Records.</p>
          <p>BookMyDoc Is A User-Friendly Platform That Allows You To Book Appointments With Top Doctors And Specialists Right From The Comfort Of Your Home. Our Platform Is Designed To Make The Process Simple And Hassle-Free, Ensuring You Can Access Quality Healthcare Whenever You Need It.</p>
          <b className='text-gray-800 '>Our Vision</b>
          <p>Our Vision Is To Provide A Convenient And Efficient Way For Individuals To Access Quality Healthcare. We Are Committed To Making Healthcare Accessible To Everyone, And We Are Always Striving To Improve Our Platform To Meet The Needs Of Our Users.</p>
        </div>
      </div>

      <div className='text-xl my-4 '>
        <p>WHY CHOOSE US</p>
      </div>

      <div className='flex flex-col md:flex-row mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>EFFICIENCY</b>
          <p>Efficient appointment booking process, quick access to doctor profiles, and easy payment options.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>CONVENIENCE</b>
          <p>Convenient booking process, easy access to doctor profiles, and quick payment options.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>PERSONALIZATION</b>
          <p>Personalized appointment booking process, easy access to doctor profiles, and quick payment options.</p>
        </div>

      </div>

    </div>
  )
}

export default About