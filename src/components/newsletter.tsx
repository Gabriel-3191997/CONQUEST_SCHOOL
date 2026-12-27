function Newsletter(){

    return(

        <>
            <div className=" bg-teal-900 md:h-96 h-80">
                <h1 className="text-center capitalize text-white font-sans font-bold text-4xl md:pt-20 pt-8">
                    signup newsletter
                </h1>
               <div className="flex flex-wrap justify-center items-center">
                 <form action="#" method="post" className="w-auto">
                    <div className="my-10">
                        <input type="email" name="email" id="email" className="bg-white rounded py-5 md:w-lg w-80 text-gray-900 px-3" placeholder="john@example.com" disabled/>
                    </div>
                </form>
               </div>
        </div>
        </>
    )
}

export default Newsletter
