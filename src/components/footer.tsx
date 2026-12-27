// import logo from "../assets/images/Conquest School Shield Crest-removebg.png"
import CopyRight from "./copyright";

function Footer() {
    
    return(

        <>
            <div id="contact" className="scroll-mt-20 h-auto min-h-96 overflow-x-clip bg-teal-50 flex flex-wrap md:justify-between justify-start items-start md:mx-0 mx-0">
                <div className="flex flex-wrap md:justify-evenly justify-start md:mx-14 mx-5 items-start md:gap-0 gap-5">
                    <div className="w-20 h-32 md:mt-10 mt-0 md:mx-8 mx-5 bg-teal-50">
                    {/* <img src={logo} alt="logo" className="w-20 md:h-auto h-auto object-cover" /> */}
                    </div>
                    <div className="w-full max-w-72 md:mx-8 md:h-auto h-auto bg-teal-50">
                        <p className="font-sans text-md md:mt-8 mt-0 text-gray-900">
 Follow school stories, important announcements, and student highlights as we share the moments shaping our community.
                        </p>
                        {/* address */}
                        <div className="md:h-32 md:my-8 my-3 bg-teal-50 h-auto">
                            <ul className="font-sans text-teal-900">
                                {/* address */}
                                <li className="md:py-2 py-2 capitalize">
                                    23rd street ohio
                                </li>
                                <li className="md:py-2 py-2">
                                    <a href="#">
                                        info@schoolemail.example.com
                                    </a>
                                </li>
                                 <li className="md:py-2 py-2">
                                   +(001)000000
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="bg-teal-50 flex flex-wrap  md:justify-end md:items-end justify-start items-start   md:gap-20 gap-5">
                <div className="w-full max-w-80 h-auto bg-teal-50">
                    <ul className="font-sans md:mx-0 mx-5 text-teal-950 md:mt-10 mt-8 md:text-lg text-md capitalize">
                        <li className="py-2">
                            <a href="#banner">home</a>
                            </li>
                             <li className="py-2">
                            <a href="#about">about</a>
                            </li>
                             <li className="py-2">
                            <a href="#academics">academics</a>
                            </li>
                             <li className="py-2">
                            <a href="#campus-life">campus life</a>
                        </li>
                         <li className="py-2">
                            <a href="#admission">admission</a>
                        </li>
                </ul>
                </div> 
                <div className="w-full max-w-80 h-auto bg-teal-50">
                    <ul className="font-sans md:mx-0 mx-5 text-teal-950 md:mt-10 mt-8 md:text-lg text-md capitalize">
                        <li className="py-2">
                            <a href="#admission">get admission </a>
                            </li>
                             <li className="py-2">
                            <a href="#">meet our staffs</a>
                            </li>
                             <li className="py-2">
                            <a href="#">accreditation</a>
                        </li>
                         <li className="py-2">
                            <a href="#contact">contact</a>
                        </li>
                </ul>
                </div>
                </div>
               {/* copyright */}
            <CopyRight/>
            </div>
             
        </>
    )
}

export default Footer;
