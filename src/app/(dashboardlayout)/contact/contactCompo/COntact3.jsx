
"use client"
import Link from 'next/link';
import React from 'react';


const COntact3 = ({ guderros }) => {








    return (
        <div>
            <div>

                <div className="card bg-base-100 w-96 shadow-sm">
                    <figure>
                        <img
                            src={guderros?.image}
                            alt="Shoes" />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">{guderros?.sku}</h2>
                        <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                        <div className="card-actions justify-end">
                           <Link href={`/contact/${guderros.ratings}`}> <button className="btn btn-primary">{guderros?.category}</button></Link>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default COntact3;