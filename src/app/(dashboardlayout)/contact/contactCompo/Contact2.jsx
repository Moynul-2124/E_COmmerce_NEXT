

"use client"
import React from 'react';

const Contact2 = ({handle}) => {
    return (
        <div>
            <div>

                    <p className='hover:cursor-pointer hover:text-green-800 hover:scale-3d'>{handle?.name}</p>

            </div>
        </div>
    );
};

export default Contact2;