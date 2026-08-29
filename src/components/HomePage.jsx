import React from 'react'

const HomePage = () => {
  return (
    <div className='px-4 sm:px-6 lg:px-8'>
      <section className='mt-9 max-w-7xl mx-auto'>

        <h1 className='text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-center font-serif leading-tight'>
          Express Your Identity with our
          <br className='hidden sm:block' />
          unique style.
        </h1>

        <p className='text-center text-base sm:text-lg text-gray-600 mt-4'>
          Discover styles that speak for you and make every look uniquely yours.
        </p>

        <div className='
          grid
          grid-cols-1
          sm:grid-cols-2
          md:grid-cols-2
          lg:flex
          lg:justify-center
          lg:items-center
          gap-4
          mt-9
        '>

          <img
            className='w-full sm:w-full md:w-full lg:h-[300px] lg:w-[250px] h-[350px] sm:h-[300px] object-cover rounded-lg'
            src='https://images.unsplash.com/photo-1574201635302-388dd92a4c3f?q=80&w=765&auto=format&fit=crop'
            alt='Fashion style'
          />

          <img
            className='w-full sm:w-full md:w-full lg:h-[300px] lg:w-[250px] h-[350px] sm:h-[300px] object-cover rounded-lg'
            src='https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?q=80&w=765&auto=format&fit=crop'
            alt='Fashion style'
          />

          <img
            className='w-full sm:w-full md:w-full lg:h-[300px] lg:w-[250px] h-[350px] sm:h-[300px] object-cover rounded-lg'
            src='https://img.magnific.com/premium-photo/stylish-twin-sisters-showcase-unique-fashion-sense-modern-studio-setting_1326977-22972.jpg?semt=ais_hybrid&w=740&q=80'
            alt='Fashion style'
          />

          <img
            className='w-full sm:w-full md:w-full lg:h-[300px] lg:w-[250px] h-[350px] sm:h-[300px] object-cover rounded-lg'
            src='https://images.unsplash.com/photo-1684791323743-75437f927457?w=600&auto=format&fit=crop'
            alt='Fashion style'
          />

        </div>

      </section>
      <div className='mb-[40px]'>

      </div>
    </div>
  )
}

export default HomePage
