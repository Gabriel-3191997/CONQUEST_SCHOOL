import img_1 from "../assets/images/images (13).jpeg"
import img_2 from "../assets/images/images (35).jpeg"
import img_3 from "../assets/images/images (32).jpeg"

function Updates() {

    return(

        <>
        <div id="campus-life" className="scroll-mt-20 md:h-fit lg:h-fit h-fit md:mb-20 mb-20 bg-white">
                <div className="flex flex-wrap md:justify-between bg-white">
                     <h1 className="md:text-left lg:text-left text-center font-sans capitalize md:mx-20 lg:mx-20 mx-8 md:my-14 text-teal-950 lg:my-14 my-10 font-bold md:text-3xl lg:text-3xl text-3xl">
                   campus life
                    </h1>
                    <a href="#" className="text-teal-900 lowercase text-lg hover:underline md:mx-24 lg:mx-24 mx-10 md:my-8 lg:my-8 my-5">
                        see more
                    </a>
               </div>
                <div className="flex flex-wrap justify-center items-center md:justify-start md:items-start lg:justify-start lg:items-start md:gap-10 lg:gap-10 gap-5 bg-white md:mx-20 lg:mx-20 mx-auto">
                    <div className="w-80 h-auto bg-white">
                        {/* card 1 */}
                        <div className="w-80 h-60 bg-gray-900 rounded">
                            <img src={img_1} alt="image_1" className="rounded cursor-pointer hover:brightness-50 w-full h-full object-cover" />
                        </div>
                        {/* description */}
                        <div className="h-auto bg-white shadow shadow-xs shadow-teal-100 md:pb-2 pb-2" id="desc">
                              <h1 className="text-left font-sans font-bold text-2xl md:mx-3 mx-3 text-teal-950 py-3 capitalize">
                            daycare
                        </h1>
                        {/* paragraph */}
                        <p className="font-sans text-left py-3 text-gray-800 md:mx-3 mx-3">
                            Children learn through caring guidance, play, and discovery each day.
                            </p>
                            {/* <div className="md:my-5 my-5 md:mx-3 mx-3 bg-white">
                                  <a href="#" className="bg-teal-900 text-white py-3 px-5 text-left rounded font-sans">
                                readmore
                            </a>
                          </div> */}
                      </div>
                    </div>
                    {/* card 2 */}
                    <div className="w-80 h-auto bg-white">
                        <div className="w-80 h-60 bg-gray-900 rounded">
                            
                            <img src={img_2} alt="image_2" className="rounded w-full cursor-pointer hover:brightness-50 h-full object-cover" />
                        </div>
                                                {/* description */}
                        <div className="h-auto bg-white shadow shadow-xs shadow-teal-100 md:pb-2 pb-2" id="des">
                                <h1 className="text-left font-sans font-bold md:mx-3 mx-3 text-2xl text-teal-950 py-3 capitalize">
                            bus - onboarding
                        </h1>
                        {/* paragraph */}
                        <p className="font-sans text-left py-3 md:mx-3 mx-3 text-gray-800">
                            Families can prepare students for safe, organized daily school transportation.
                            </p>
                              {/* <div className="md:my-5 my-5 bg-white md:mx-3 mx-3">
                                  <a href="#" className="bg-teal-900 text-white py-3 px-5 text-left rounded font-sans">
                                readmore
                            </a>
                          </div> */}
                    </div>
                    </div>
                    {/* card 3 */}
<div className="w-80 h-auto bg-white">
                        <div className="w-80 h-60 bg-gray-900 rounded">
                             <img src={img_3} alt="image_3" className="rounded w-full cursor-pointer hover:brightness-50 h-full object-cover" />
                        </div>
                                                {/* description */}
                        <div className="h-auto bg-white shadow shadow-xs shadow-teal-100 md:pb-2 pb-2" id="desc">
                            <h1 className="text-left font-sans font-bold text-2xl text-teal-950 py-2 md:mx-3 mx-3 capitalize">
                            comfortable learning environment
                        </h1>
                        {/* paragraph */}
                        <p className="font-sans text-left py-2 text-gray-800 md:mx-3 mx-3">
                            Well-prepared classrooms help students focus, connect, and enjoy learning together.
                            </p>
                              {/* <div className="md:my-5 my-5 bg-white mx-3">
                                  <a href="#" className="bg-teal-900 text-white py-3 px-5 text-left rounded font-sans">
                                readmore
                            </a>
                          </div> */}
                        </div>
</div>
                </div>
        </div>
        </>
    )
}

export default Updates
