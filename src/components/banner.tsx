import img from "../assets/images/images (25).jpeg"
function Banner() {

    return(

        <>
            <div id="banner" className="scroll-mt-20 bg-white h-auto md:h-fit flex flex-wrap justify-evenly lg:justify-evenly  md:mt-10 lg:mt-10">
                <div className="md:w-xl lg:w-xl bg-white w-auto md:h-auto lg:h-auto h-72 md:ml-32 lg:ml-32 ml-0">
                    <h1 className="md:text-5xl lg:text-5xl text-5xl text-teal-950 md:mt-10 lg:mt-10 mt-8 capitalize font-extrabold md:mx-20 mx-8">
                      
                            "education is what a child deserves &amp; that matters"
                            </h1>   
                        
                </div>
                <div className="w-xl md:h-auto lg:h-auto h-80 rounded-md bg-teal-800 md:mx-auto mx-3">
                    <img src={img} alt="" className="w-full h-full rounded-md object-cover cursor-pointer" />
                </div>
        </div>
        </>
    )
}

export default Banner;
