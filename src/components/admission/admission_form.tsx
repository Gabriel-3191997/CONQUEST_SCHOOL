function Form(){

    return(

        <>
            <form action="#" method="post" className="flex flex-wrap justify-center  items-center gap-5 bg-teal-900 h-auto md:w-md w-full">
              
               {/* first name */}
                <div className="w-96 py-2 mx-5 md:mt-8 mt-3"> 
                    <input type="text" name="fristname" id="firstname" className="border-none border-gray-300 py-3 px-3 rounded bg-white capitalize w-full text-gray-900 font-sans text-md" placeholder="first name" />
                </div>
                {/* last name */}
                 <div className="w-96 py-2 mx-5"> 
                    <input type="text" name="lastname" id="lastname" className="border-none border-gray-300 py-3 px-3 rounded bg-white capitalize w-full text-gray-900 font-sans text-md" placeholder="last name" />
                </div>

                {/* address 1 */}
                <div className="w-96 py-2 mx-5"> 
                    <input type="text" name="lastname" id="lastname" className="border-none border-gray-300 py-3 px-3 rounded bg-white capitalize w-full text-gray-900 font-sans text-md" placeholder="address 1" />
                </div>
                {/* address 2 */}
                <div className="w-96 py-2 mx-5"> 
                    <input type="text" name="lastname" id="lastname" className="border-none border-gray-300 py-3 px-3 rounded bg-white capitalize w-full text-gray-900 font-sans text-md" placeholder="address 2" />
                </div>
                {/* phone number */}
                <div className="w-96 py-2 mx-5"> 
                    <input type="tel" name="phonenumber" id="phonenumber" className="border-none border-gray-300 py-3 px-3 rounded bg-white capitalize w-full text-gray-900 font-sans text-md" placeholder="contact number" />
                </div>
                {/* email address */}
                <div className="w-96 py-2 mx-5"> 
                    <input type="email" name="email" id="email" className="border-none border-gray-300 py-3 px-3 rounded bg-white capitalize w-full text-gray-900 font-sans text-md" placeholder="email address" />
                </div>
                {/* age */}
                <div className="w-96 py-2 mx-5"> 
                    <input type="text" name="lastname" id="lastname" className="border-none border-gray-300 py-3 px-3 rounded bg-white capitalize w-24 text-gray-900 font-sans text-md" placeholder="age" />
                </div>
        </form>
        </>
    )
}

export default Form;