import { useEffect, useState } from "react"
// import Paragraph from "./paragraph"
import img from "../assets/images/images (30).jpeg"

function Section(){
    const [studentCount, setStudentCount] = useState(0)

    useEffect(() => {
        let animationFrame = 0
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setStudentCount(2000)
            return
        }

        let startTime = performance.now()
        const animate = (now: number) => {
            const elapsed = now - startTime
            if (elapsed >= 2000) {
                startTime = now
            }
            const progress = Math.min((now - startTime) / 2000, 1)
            setStudentCount(2000 - Math.round(progress * 2000))
            animationFrame = window.requestAnimationFrame(animate)
        }

        animationFrame = window.requestAnimationFrame(animate)
        return () => {
            window.cancelAnimationFrame(animationFrame)
        }
    }, [])

    return (

        <>
            <div id="about" className="scroll-mt-20 flex flex-wrap justify-evenly rounded-lg md:mt-24 mt-20 bg-teal-50 md:h-auto lg:h-auto h-fit md:mx-10 lg:mx-10 mx-auto">
                <div className="w-96 h-96 bg-teal-900 rounded-md md:mx-0 mx-3 md:mt-10 lg:mt-10">
                    <img src={img} alt="" className="w-full hover:brightness-50 cursor-pointer h-full rounded-md object-cover" />
                </div>
                <div className="w-lg h-auto bg-teal-50 md:mt-10 lg:mt-10">
                    <h1 className="md:text-3xl md:mx-auto mx-5 text-teal-950 text-4xl md:my-0 my-5 font-bold  capitalize text-left">
                        about our school
                    </h1>
                    <div className="py-5 bg-teal-50">
                <p className="font-sans text-gray-950 md:text-md lg:text-md text-lg md:mx-auto mx-5">
                    Conquest School brings students, families, and educators together in a supportive school community, where meaningful learning, curiosity, and personal growth help every learner build confidence and prepare for a bright future.
                </p>
                <div className="md:my-5 my-5">
                     <p className="font-sans text-gray-950 md:text-md lg:text-md text-lg md:mx-auto mx-5">
                        Across grade levels, students build knowledge, confidence, and practical skills through supportive teaching and active learning, discovering interests and setting goals while preparing for future choices and opportunities in their lives.
                        <br />
                        <span className="text-teal-900 cursor-pointer hover:underline">readmore</span>
                </p>
                </div>

                {/* estimate */}

                <div className="flex flex-col md:justify-start md:items-start md:my-8 justify-center items-center mx-5 my-10 bg-teal-50">
                    <h1 className="font-sans font-semibold md:text-3xl text-5xl text-left">{studentCount}+</h1>
                    <div className="flex flex-col md:justify-start my-2 md:items-start">
                        <div className="bg-teal-700 h-1 w-10"></div>
                        <p className="font-sans md:text-md lg:text-md text-2xl text-gray-900 text-center py-2 lowercase">STUDENTS</p>
                    </div>
                </div>
        </div>
                </div>
        </div>
        </>
    )
}

export default Section
