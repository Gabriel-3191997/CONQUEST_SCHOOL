import { useState } from "react"
import img from "../assets/images/images (19).jpeg"
import AdmissionForm from "./admission/form"

function Admin() {
    const [isFormOpen, setIsFormOpen] = useState(false)
    
    return (
        
        <>
            <div id="admission" className="scroll-mt-20 bg-teal-900 md:h-96 h-full">
                <div className="flex flex-wrap md:justify-start md:items-start justify-center md:gap-5 gap-5 items-center">
                    <div className="md:w-xl w-full bg-teal-800 md:h-96 h-72">
                        <img src={img} alt="img"  className="w-full h-96 cursor-pointer hover:brightness-50 object-cover" />
                    </div>
                    <div className=" w-auto md:mt-24 mt-28 md:w-auto md:h-96 h-96">
                        <h1 className="text-left capitalize text-white font-sans text-4xl font-bold">
                            apply for admission
                        </h1>
                        <div className="md:my-20 my-20 cursor-pointer flex flex-wrap justify-center items-center md:justify-start md:items-start mx-8">
                            <button type="button" onClick={() => setIsFormOpen(true)} className="text-xl text-white text-center py-5 px-20 capitalize hover:bg-teal-800 border cursor-pointer border-white rounded">apply now</button>
                        </div>
                        
                        {/* <p className="font-sans text-lg text-gray-900">
                                Families interested in joining our school can explore available programs, learn what to expect during enrollment, and connect with our team for guidance through each step of the admission process.
                            </p> */}
                    </div>
                </div>
        </div>
        {isFormOpen && <AdmissionForm onClose={() => setIsFormOpen(false)} />}
        </>
    )
}

export default Admin
