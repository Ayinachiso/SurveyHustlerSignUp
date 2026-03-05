'use client'

import React, { useCallback, useMemo, useState } from 'react'
import Image from 'next/image'
import wood from '@/public/woodbg.svg'
import logoOnly from '@/public/onlylogo.svg'
import logoText from '@/public/surveyquest_text.svg'
import vectorBelow from '@/public/vector_below.svg'
import { AnimatePresence, motion } from 'framer-motion'
import StepOne from './steps/StepOne'
import StepThree from './steps/StepThree'
import StepFour from './steps/StepFour'

type Direction = 1 | -1

// Number of steps to show in the top stepper. We now have three pages:
// 1) Personal information, 2) Academic information, 3) Welcome
const STEPPER_STEPS = 3

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value))
}

function Stepper({ currentStepIndex, inStepProgress, justAdvanced, trailingComplete, showVerifyModal }: { currentStepIndex: number; inStepProgress: number; justAdvanced: boolean; trailingComplete: boolean; showVerifyModal: boolean }) {
  // Flow rules:
  // - The leading track (before circle 1) fills while on step 0
  // - After clicking Next, circle 1 fills fully (not during typing)
  // - The bar between circle n and n+1 fills while on step n+1
  // - The trailing right track fills while on the last step
  const circles = new Array(STEPPER_STEPS).fill(0)
  // First leading bar is prefilled from the start per new design
  const leftBarFill = 1

  return (
    <div className="w-full max-w-[560px] mx-auto flex items-center justify-center gap-0 select-none">
      {/* Leading bar that fills during Step 1 input */}
      <div className="relative flex-1 h-2 rounded-full border border-[#B3935E] bg-transparent overflow-hidden -mr-px">
        <motion.div
          className="absolute left-0 top-0 h-full bg-[#B3935E] rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${leftBarFill * 100}%` }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        />
      </div>
      {circles.map((_, index) => {
        // Circles fill once you move past them, except the last circle which fills when you arrive on it
        const isLastCircle = index === STEPPER_STEPS - 1
        let circleFill = 0
        if (index === 0) {
          // Step 1 circle is filled from the start
          circleFill = 1
        } else if (index === 1) {
          // Step 2 circle fills when you reach step 2
          circleFill = currentStepIndex >= 1 ? 1 : 0
        } else if (isLastCircle) {
          // Step 3 circle fills when you reach step 3
          circleFill = currentStepIndex >= index ? 1 : 0
        }
        // Bar after this circle
        // Bars between circles
        // While on the same step as this circle, fill its outgoing bar by in-step progress
        // Once you move past the step, the bar stays filled
        let barFill = 0
        if ((index === 0 && currentStepIndex === 0) || (index === 1 && currentStepIndex === 1)) {
          barFill = clamp(inStepProgress, 0, 1)
        } else if (currentStepIndex > index) {
          barFill = 1
        } else {
          barFill = 0
        }
        const isLast = index === STEPPER_STEPS - 1
        return (
          <React.Fragment key={index}>
            <div className="flex items-center gap-0">
              <div className="relative z-10 w-8 h-8 shrink-0 rounded-full border-2 border-[#B3935E] overflow-hidden text-[13px] font-semibold text-[#2E2F32] bg-transparent flex items-center justify-center">
                <span className="relative z-10">{index + 1}</span>
                <motion.div
                  className="absolute left-0 top-0 h-full bg-[#B3935E]"
                  style={{ width: 0 }}
                  animate={{ width: `${circleFill * 100}%` }}
                  transition={{ duration: 0.45, ease: 'easeInOut' }}
                />
              </div>
            </div>
            {!isLast && (
              <div className="relative flex-1 h-2 rounded-full border border-[#B3935E] bg-transparent overflow-hidden -mx-px">
                <motion.div
                  className="absolute left-0 top-0 h-full bg-[#B3935E] rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${barFill * 100}%` }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                />
              </div>
            )}
          </React.Fragment>
        )
      })}
      {/* Trailing bar after the last circle */}
      <div className="relative flex-1 h-2 rounded-full border border-[#B3935E] bg-transparent overflow-hidden -ml-px">
        <motion.div
          className="absolute left-0 top-0 h-full bg-[#B3935E] rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${(
            currentStepIndex === STEPPER_STEPS - 1
              ? (showVerifyModal ? 0 : trailingComplete ? 100 : 50)
              : 0
          )}%` }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        />
      </div>
    </div>
  )
}

export default function MultiStepRegistration() {
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState<string>("")
  const [stepIndex, setStepIndex] = useState<number>(0) // 0..2 (3rd is welcome)
  const [withinStepProgress, setWithinStepProgress] = useState<number>(0) // 0..1
  const [direction, setDirection] = useState<Direction>(1)
  const [justAdvanced, setJustAdvanced] = useState<boolean>(false)
  const [showVerifyModal, setShowVerifyModal] = useState<boolean>(false)
  const [trailingComplete, setTrailingComplete] = useState<boolean>(false)

  const goNext = useCallback(() => {
    setDirection(1)
    setJustAdvanced(true)
    setWithinStepProgress(0)
    setStepIndex((s) => {
      const next = Math.min(2, s + 1)
      // When moving from Academic information to Welcome, show verification modal
      if (next === 2) {
        setShowVerifyModal(true)
        setTrailingComplete(false)
        // Fill the bar before the last circle while the modal is showing
        requestAnimationFrame(() => setWithinStepProgress(1))
      }
      return next
    })
  }, [])

  const goBack = useCallback(() => {
    setDirection(-1)
    setJustAdvanced(false)
    setWithinStepProgress(0)
    setStepIndex((s) => Math.max(0, s - 1))
  }, [])

  const steps = useMemo(
    () => [
      {
        key: 'step-1',
        node: (
          <StepOne
            onNext={goNext}
            onBack={undefined}
            setProgress={(p: number) => setWithinStepProgress(p)}
            email={email}
            setEmail={setEmail}
            firstName={firstName}
            setFirstName={setFirstName}
          />
        ),
      },
      // Step 2 is now Academic information (OTP removed)
      {
        key: 'step-2',
        node: (
          <StepThree
            onNext={goNext}
            onBack={goBack}
            setProgress={(p: number) => setWithinStepProgress(p)}
          />
        ),
      },
      {
        key: 'step-3',
        node: (
          <StepFour
            onBack={goBack}
            firstName={firstName}
            onStart={() => {
              // Smoothly fill the trailing bar to 100% when user clicks Start
              setShowVerifyModal(false)
              setWithinStepProgress(1)
              setTrailingComplete(true)
            }}
          />
        ),
      },
    ],
    [goBack, goNext, email, firstName]
  )

  // clear justAdvanced after first render cycle so bars animate forward from zero instead of jumping from full
  React.useEffect(() => {
    if (justAdvanced) {
      const id = requestAnimationFrame(() => setJustAdvanced(false))
      return () => cancelAnimationFrame(id)
    }
  }, [justAdvanced])

  const variants = {
    enter: (dir: Direction) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: Direction) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0 }),
  }

  return (
    <div className="flex flex-col md:flex-row relative w-full min-h-screen">
      {/* Telegram ID is aligned to the form (right) side */}

      {/* Fixed left visual side with branding */}
      <div className="hidden md:block w-full md:w-1/2 relative min-h-[200px] md:min-h-screen">
        <Image src={wood} alt="Wooden background" fill className="relative inset-0 z-0 object-cover w-full h-full" priority />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 z-0">
          <Image src={logoOnly} alt="SurveyQuest crest logo" width={360} height={360} className="object-contain w-60 lg:w-80 h-auto" priority />
          <Image src={logoText} alt="SurveyQuest text" width={520} height={140} className="object-contain w-64 lg:w-[28rem] h-auto" priority />
          <Image src={vectorBelow} alt="Decorative underline" width={520} height={140} className="object-contain w-64 lg:w-[28rem] h-auto -mt-10 lg:-mt-16" priority />
        </div>
      </div>

      {/* Mobile header logo removed; it will show inside the form column below the ID */}

      {/* Right animated step container */}
      <div className="flex-1 bg-[#FCFAF2] flex flex-col relative overflow-y-auto overflow-x-hidden md:overflow-hidden">
        {/* Telegram ID aligned to the exact left edge of the stepper */}
        <div className="px-4 md:px-8 pt-2 md:pt-6">
          <div className="w-full max-w-[560px] mx-auto flex items-center justify-between text-[#2E2F3266] text-sm md:text-base">
            <div>Telegram User ID: 1234567890</div>
            {stepIndex > 0 && (
              <button
                type="button"
                onClick={goBack}
                className="flex items-center gap-2 py-1 text-[#B3935E]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7 7-7" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12h18" />
                </svg>
                <span>Back</span>
              </button>
            )}
          </div>
        </div>
        {/* Mobile logo above the stepper */}
        <div className="md:hidden px-4 md:px-8 pt-2">
          <div className="w-full max-w-[560px] mx-auto flex justify-center">
            <Image src={logoOnly} alt="SurveyQuest Logo" className="object-contain w-24 h-auto" priority />
          </div>
        </div>
        {/* Stepper */}
        <div className="px-4 md:px-8 pt-4 md:pt-2 flex justify-center">
          <Stepper currentStepIndex={stepIndex} inStepProgress={withinStepProgress} justAdvanced={justAdvanced} trailingComplete={trailingComplete} showVerifyModal={showVerifyModal} />
        </div>

        {/* Sliding content */}
        <div className="relative flex-1 mt-4 px-4 md:px-8 pb-8 overflow-x-hidden z-0">
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={steps[stepIndex].key}
              className="absolute inset-0"
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.6, ease: 'easeInOut' }}
            >
              {steps[stepIndex].node}
            </motion.div>
          </AnimatePresence>
          {showVerifyModal && (
            <div className="absolute inset-0 z-50 flex items-center justify-center">
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40" />

              {/* Modal box */}
              <div className="relative bg-[#fffaf5] rounded-xl shadow-xl p-6 w-[320px] md:w-[420px] text-center">
                {/* Close button */}
                <button
                  onClick={() => setShowVerifyModal(false)}
                  className="absolute right-3 top-3 text-gray-500 hover:text-gray-700 text-xl"
                >
                  ×
                </button>

                {/* Heading */}
                <div className="text-[#2b2b2b] font-bold text-2xl mb-4">
                  We sent you something
                </div>

                {/* Envelope icon */}
                <div className="flex items-center justify-center mb-4">
                  <img
                    src="/envelope-icon.svg"
                    alt="Email Sent"
                    className="w-14 h-14"
                  />
                </div>

                {/* Email text */}
                <div className="text-sm text-gray-700 leading-relaxed">
                  Click the link we sent to{" "}
                  <span className="font-medium">{email}</span> to verify your email.
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}

