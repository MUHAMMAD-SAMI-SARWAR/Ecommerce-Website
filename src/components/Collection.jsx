import React, { useState } from 'react'
import Men from './Men'
import Women from './Women'
import Sport from './Sport'
import Perfume from './Perfume'

const Collection = () => {

  const [selectedCollection, setSelectedCollection] = useState(null)

  return (
    <div className="w-full px-3 sm:px-5 md:px-8">

      {/* Collection Buttons */}
      <ul className="
        flex
        flex-wrap
        justify-center
        items-center
        gap-3
        sm:gap-4
        md:gap-5
        mt-6
        sm:mt-8
      ">

        <li
          onClick={() => setSelectedCollection('men')}
          className="
            bg-[#e26d5c]
            hover:bg-[#d7394e]
            text-white
            font-medium
            text-sm
            sm:text-base
            text-center
            px-4
            py-3
            sm:px-5
            sm:py-4
            rounded-md
            cursor-pointer
            transition-colors
            ease-in
            duration-150
            w-[calc(50%-6px)]
            sm:w-auto
          "
        >
          Men Collection
        </li>

        <li
          onClick={() => setSelectedCollection('women')}
          className="
            bg-[#e26d5c]
            hover:bg-[#d7394e]
            text-white
            font-medium
            text-sm
            sm:text-base
            text-center
            px-4
            py-3
            sm:px-5
            sm:py-4
            rounded-md
            cursor-pointer
            transition-colors
            ease-in
            duration-150
            w-[calc(50%-6px)]
            sm:w-auto
          "
        >
          Women Collection
        </li>

        <li
          onClick={() => setSelectedCollection('perfume')}
          className="
            bg-[#e26d5c]
            hover:bg-[#d7394e]
            text-white
            font-medium
            text-sm
            sm:text-base
            text-center
            px-4
            py-3
            sm:px-5
            sm:py-4
            rounded-md
            cursor-pointer
            transition-colors
            ease-in
            duration-150
            w-[calc(50%-6px)]
            sm:w-auto
          "
        >
          Perfume Collection
        </li>

        <li
          onClick={() => setSelectedCollection('sports')}
          className="
            bg-[#e26d5c]
            hover:bg-[#d7394e]
            text-white
            font-medium
            text-sm
            sm:text-base
            text-center
            px-4
            py-3
            sm:px-5
            sm:py-4
            rounded-md
            cursor-pointer
            transition-colors
            ease-in
            duration-150
            w-[calc(50%-6px)]
            sm:w-auto
          "
        >
          Sports Collection
        </li>

      </ul>

      {/* Selected Collection */}
      <div className="mt-6 sm:mt-8">
        {selectedCollection === 'men' && <Men />}
        {selectedCollection === 'women' && <Women />}
        {selectedCollection === 'sports' && <Sport />}
        {selectedCollection === 'perfume' && <Perfume />}
      </div>

    </div>
  )
}

export default Collection
