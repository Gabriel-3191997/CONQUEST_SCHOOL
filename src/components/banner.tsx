import { useEffect, useState } from "react"
import img from "../assets/images/images (25).jpeg"

const bannerText = "\"education is what a child deserves & that matters\""
const letterInterval = 1000

function Banner() {
    const [visibleCharacters, setVisibleCharacters] = useState(0)

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setVisibleCharacters(bannerText.length)
            return
        }

        let timer: number
        const typeNextCharacter = (nextCharacter: number) => {
            if (nextCharacter > bannerText.length) {
                setVisibleCharacters(0)
                timer = window.setTimeout(() => typeNextCharacter(1), 900)
                return
            }

            setVisibleCharacters(nextCharacter)
            timer = window.setTimeout(() => typeNextCharacter(nextCharacter + 1), letterInterval)
        }

        typeNextCharacter(1)
        return () => window.clearTimeout(timer)
    }, [])

    return(

        <>
            <div id="banner" className="scroll-mt-20 bg-white h-auto md:h-fit flex flex-wrap justify-evenly lg:justify-evenly  md:mt-10 lg:mt-10">
                <div className="md:w-xl lg:w-xl bg-white w-auto md:h-auto lg:h-auto h-72 md:ml-32 lg:ml-32 ml-0">
                    <h1 aria-label={bannerText} className="md:text-5xl lg:text-5xl text-5xl text-teal-950 md:mt-10 lg:mt-10 mt-8 capitalize font-extrabold md:mx-20 mx-8">
                        <span aria-hidden="true" className="typing-caret">{bannerText.slice(0, visibleCharacters)}</span>
                    </h1>
                        
                </div>
                <div className="w-xl md:h-96 lg:h-96 h-80 rounded-md bg-teal-800 md:mx-auto mx-3">
                    <img src={img} alt="" className="w-full md:h-96 h-80 rounded-md object-cover cursor-pointer" />
                </div>
        </div>
        </>
    )
}

export default Banner;
