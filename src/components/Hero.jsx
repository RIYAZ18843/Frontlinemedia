import React from 'react'

const Hero = () => {
  return (
    <section className="text-gray-600 body-font">
      <div className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
        <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
          <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-gray-900">Unlock Your Potential in Tech
            <br className="hidden lg:inline-block"/>with Frontline Media
          </h1>
          <p className="mb-8 leading-relaxed">A college degree doesn't matter—what truly counts are your skills, discipline, and mindset. Invest in knowledge, and success will follow. Join Frontline Media, where innovation meets opportunity in software development, AI, cloud solutions, and digital transformation.</p>
          <div className="flex justify-center">
            <button className="inline-flex text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg">Get Started</button>
            <button className="ml-4 inline-flex text-gray-700 bg-gray-100 border-0 py-2 px-6 focus:outline-none hover:bg-gray-200 rounded text-lg">Learn More</button>
          </div>
        </div>
        <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
          <img 
            className="object-cover object-center rounded" 
            alt="Frontline Media Team" 
            src="https://courses.frontlinesedutech.com/wp-content/uploads/2023/09/flm-team-4.jpg"
            width="720"
            height="600"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero