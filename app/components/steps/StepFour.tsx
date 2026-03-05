'use client'

import Image from 'next/image'
import React from 'react'
import { Jost, Nothing_You_Could_Do } from "next/font/google";
import logoOnly from '@/public/onlylogo.svg'
import woodbg from '@/public/woodbg.svg'
const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500", "700"], // choose the weights you need
});

const nothingYouCouldDo = Nothing_You_Could_Do({
  subsets: ["latin"],
  weight: ["400"],
});

type Props = { onBack?: () => void; onStart?: () => void; firstName?: string }

export default function StepFour({ onBack, onStart, firstName }: Props) {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="p-4 md:p-12 w-full max-w-2xl">
        <div>
          <h1 className="text-xl md:text-4xl font-extrabold mb-6 text-[#B3935E] text-left">Welcome to SurveyHustler</h1>
          <h2
            className={`${nothingYouCouldDo.className} font-normal leading-none tracking-normal text-left text-[#B3935E] mb-6 text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[63px]`}
          >
            {firstName || 'Friend'}
          </h2>
        </div>
        <div className="space-y-6">
          <div>
            <div className="text-[#090909] font-bold text-xl md:text-2xl mb-2">As the owner of a Survey,</div>
            <div className="font-extralight text-sm md:text-base text-black">
              You now have access to the biggest platform of survey respondents in CU at your reach. Those surveys will be filled in no time!
            </div>
          </div>
          <div>
            <div className="text-[#090909] font-bold text-xl md:text-2xl mb-2">As a Survey respondent,</div>
            <div className="font-extralight text-sm md:text-base text-black">
              Get paid to answer other's survey at the price they set. Don't worry, we have done it in such a way you can't get paid below N75 per survey!
            </div>
          </div>
          <div>
            <div className="font-extralight text-sm md:text-base text-black mb-6">
              Start the Telegram bot to commence your journey as a SurveyHustler!
            </div>
          </div>
        </div>
        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={onStart}
            className={`${jost.className} bg-[#B3935E] text-white flex items-center justify-center gap-4 py-3 px-6 rounded-xl w-full hover:bg-[#9B7D4E] transition-colors`}
          >
            {/* Circular background with logo inside */}
            <div className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden">
              <Image
                src={woodbg} // circular background
                alt="Circle Background"
                fill
                className="object-cover"
              />
              <Image
                src={logoOnly} // logo inside circle
                alt="Logo"
                width={28}
                height={28}
                className="relative z-10 w-8 h-8 sm:w-10 sm:h-10 object-contain"
              />
            </div>

            {/* Bigger text */}
            <span className="text-lg sm:text-xl font-medium">Start SurveyHustler bot</span>
          </button>
        </div>
      </div>
    </div>
  )
}

