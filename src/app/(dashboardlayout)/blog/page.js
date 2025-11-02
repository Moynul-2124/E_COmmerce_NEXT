"use client";
import React, { useState } from "react";
import { BiSolidDownArrow } from "react-icons/bi";
import { MdSearchOff } from "react-icons/md";
import Nametag from "./blogMAP/Nametag.jsx";
import Producttag from "./blogMAP/Producttag.jsx";



const Page = () => {
    const [showArticles, setShowArticles] = useState(true); // toggle for Nametag visibility
    const [showCategories, setShowCategories] = useState(true);

    return (
        <div className="bg-white min-h-screen text-black">
            <div className="flex container mx-auto justify-center gap-20 py-12">
                {/* Left Column */}
                <div className="min-w-sm min-h-screen w-[20px] border">
                    {/* Search Bar */}
                    <div className="flex justify-between py-2 my-4 items-center border rounded-xl">
                        <fieldset className="fieldset">
                            <input
                                type="text"
                                className="px-2 text-xl outline-none"
                                placeholder="Type here"
                            />
                        </fieldset>
                        <h1 className="text-4xl">
                            <MdSearchOff />
                        </h1>
                    </div>

                    {/* Recent Articles header */}
                    <div
                        className="flex justify-center items-center border-b w-[300px] pb-3 mx-auto gap-12 cursor-pointer"
                        onClick={() => setShowArticles(!showArticles)}
                    >
                        <p className="text-2xl font-semibold">Recent Articles</p>
                        <BiSolidDownArrow
                            className={`text-xl transition-transform duration-300 ${showArticles ? "rotate-0" : "rotate-180"
                                }`}
                        />
                    </div>

                    {/* Nametag section (hidden when showArticles = false) */}
                    {showArticles && (
                        <div className="px-4 py-2">
                            <Nametag />
                        </div>
                    )}

                    {/* Categories header */}
                    <div
                        className="flex justify-center items-center border-b w-[300px] pb-3 mx-auto gap-12 mt-6 cursor-pointer"
                        onClick={() => setShowCategories(!showCategories)}
                    >
                        <p className="text-2xl font-semibold">Categories</p>
                        <BiSolidDownArrow
                            className={`text-xl transition-transform duration-300 ${showCategories ? "rotate-0" : "rotate-180"
                                }`}
                        />
                    </div>

                    {/* Categories content */}
                    {showCategories && (
                        <div className="px-4 py-2">
                            <p>Technology</p>
                            <p>Design</p>
                            <p>Cosmetic</p>
                            <p>CLothes</p>
                            <p>Bakery</p>
                            <p>Seafood</p>
                            <p>Watch</p>
                            
                        </div>
                    )}
                </div>

                {/* Right Column */}
                <div className="min-w-3xl min-h-screen w-[30px] border">


                        
                           <Producttag></Producttag>





                </div>
                
                
                
        
                </div>
        </div>
    );
};

export default Page;
