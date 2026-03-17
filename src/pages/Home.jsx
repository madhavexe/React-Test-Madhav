import React from 'react'
import Navbar from '../components/Navbar'

const Home = () => {
  return (
    <div>
        <Navbar />
        <section class="text-black! flex flex-col gap-5 lg:gap-10 px-4 lg:px-10 py-20">
        <div class="self-center">
            <p class="text-center text-[2.2rem] font-bold">Lorem ipsum dolor sit amet consectetur.</p>
            <p class="text-[1.5rem]">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptate, tenetur.</p>
        </div>
        <div class="flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-10">
            <img class=" rounded-2xl lg:w-[50%]" src="https://images.unsplash.com/photo-1520209759809-a9bcb6cb3241?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW1nfGVufDB8fDB8fHww" alt=""/>
            <div class="lg:w-[50%] flex flex-col gap-5">
                <p class="text-[1.5rem]">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Provident,
                    blanditiis?</p>
                <div class="flex flex-col gap-6 lg:gap-10">
                    <div>
                        <p class=" mb-3 text-[1.8rem] font-semibold">Lorem ipsum dolor sit.</p>
                        <div class="bg-gray-500 h-3 rounded-2xl w-full">
                            <div class="bg-[#14532d] rounded-2xl h-3 w-[70%]"></div>
                        </div>
                    </div>
                    <div>
                        <p class=" mb-3 text-[1.8rem] font-semibold">Lorem ipsum dolor sit.</p>
                        <div class="bg-gray-500 h-3 rounded-2xl w-full">
                            <div class="bg-[#14532d] rounded-2xl h-3 w-[90%]"></div>
                        </div>
                    </div>
                    <div>
                        <p class=" mb-3 text-[1.8rem] font-semibold">Lorem ipsum dolor sit.</p>
                        <div class="bg-gray-500 h-3 rounded-2xl w-full">
                            <div class="bg-[#14532d] rounded-2xl h-3 w-[50%]"></div>
                        </div>
                    </div>
                </div>
                <button
                    class=" text-white px-5 py-3 bg-[#14532d] rounded-2xl hover:bg-transparent hover:text-black transition-all duration-500 w-max text-[1.5rem]">Get
                    A Quote</button>
            </div>
        </div>
    </section>
    </div>
  )
}

export default Home