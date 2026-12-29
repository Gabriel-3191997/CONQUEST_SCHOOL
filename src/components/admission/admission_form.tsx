function Form(){

    return(

        <>
            <form action="#" method="post" className="grid h-auto md:h-fit grid-cols-2 content-center gap-2">
              
               {/* first name */}
                <div className="w-full py-2"> 
                    <input type="text" name="firstname" id="firstname" className="w-full rounded-none capitalize bg-white px-2 py-3 font-sans text-teal-950" placeholder="first name" />
                </div>
                {/* last name */}
                 <div className="w-full py-2"> 
                    <input type="text" name="lastname" id="lastname" className="w-full rounded-none capitalize bg-white px-2 py-3 font-sans text-teal-950" placeholder="last name" />
                </div>

                {/* address 1 */}
                <div className="w-full py-2"> 
                    <input type="text" name="address1" id="address1" className="w-full rounded-none capitalize bg-white px-2 py-3 font-sans text-teal-950" placeholder="address 1" />
                </div>
                {/* address 2 */}
                <div className="w-full py-2"> 
                    <input type="text" name="address2" id="address2" className="w-full rounded-none capitalize bg-white px-2 py-3 font-sans text-teal-950" placeholder="address 2" />
                </div>
                {/* phone number */}
                <div className="w-full py-2"> 
                    <input type="tel" name="phonenumber" id="phonenumber" className="w-full rounded-none captialize bg-white px-2 py-3 font-sans text-teal-950" placeholder="contact number" />
                </div>
                {/* email address */}
                <div className="w-full py-2"> 
                    <input type="email" name="email" id="email" className="w-full text-teal-950 rounded-none capitalize bg-white px-2 py-3 font-sans" placeholder="email address" />
                </div>
                {/* age */}
                <div className="w-full py-2"> 
                    <input type="number" name="age" id="age" className="w-full rounded-none capitalize bg-white px-2 py-3 font-sans text-teal-950" placeholder="age" />
                </div>
                {/* date of birth */}
                <div className="w-full py-2"> 
                    <input type="date" name="DOB" id="DOB" className="w-full text-teal-950 rounded-none capitalize bg-white px-2 py-3 font-sans" />
                </div>
                {/* admission date */}
                <div className="w-full py-2"> 
                    <input type="date" name="DOB" id="DOB" className="w-full text-teal-950 rounded-none capitalize bg-white px-2 py-3 font-sans" />
                </div>
                {/* semester */}
                <div className="w-full py-2">   
                    <select name="semester" id="semester" className="px-3 w-full py-3.5 capitalize text-teal-950 bg-white border-none">
                       <option value="semester">semester</option>
                        <option value="summer">summer</option>
                        <option value="spring">spring</option>
                        <option value="winter">winter</option>
                        <option value="autumn">autumn</option>

                    </select>
                </div>
                <div className="col-span-2 w-full py-2">
                    <textarea name="comment" id="comment" className="h-60 w-full rounded-none bg-white px-3 py-2 font-sans text-gray-900" placeholder="comment"></textarea>
                </div>
                {/* submit button */}
                <div className="py-1 flex flex-wrap justify-center items-center">
                    <button type="submit" className="py-4 border border-white rounded-xs text-white text-lg w-80 font-sans lowercase cursor-pointer">submit</button>
                </div>
        </form>
        </>
    )
}

export default Form;
