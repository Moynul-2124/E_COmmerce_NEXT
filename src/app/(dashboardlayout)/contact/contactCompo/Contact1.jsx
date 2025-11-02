


"use client"
import Title from '@/app/(mainlayout)/Componenets/Fixed/Title';
import React, { useEffect, useState } from 'react';
import Contact2 from './Contact2';
import COntact3 from './COntact3';

const Contact1 = () => {

    const [nameone, nametwo] = useState()

    const [sima, reshma] = useState([])

    function pussypali(para) {

        nametwo(para)

    }

    useEffect(() => {



        const nunutekhaddho = async () => {



            const dhon = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/topics`)

            const mon = await dhon.json()


            reshma(mon)



        }


        nunutekhaddho()




    }, [])



    const fetchdata = nameone?sima.filter(product => product.ratings == nameone):sima









    return (
        <div>
            <div className='flex container mx-auto justify-center gap-8 py-12'>



                <div className='w-[30%] h-[60vh] border'>

                    <div className='text-center border-b py-2'><Title gudu="Category"></Title></div>


                    <div className='flex flex-col gap-6 my-8'>



                        {sima.map((sundor) => (

                            <div key={sundor.ratings}>

                                <p onClick={() => pussypali(sundor.ratings)}><Contact2 handle={sundor}></Contact2></p>

                            </div>


                        ))}








                    </div>













                </div>



                <div className='w-[60%] min-h-screen border'>

                    <div className='text-center border-b py-2'> <Title gudu="Smart"></Title></div>


                    <div className='flex flex-col items-center gap-8 py-12 '>
                        {fetchdata?.map((nunu) => (


                            <div key={nunu.ratings}>


                                <p><COntact3 guderros={nunu}></COntact3></p>

                            </div>


                        ))}


                    </div>

                </div>







            </div>






        </div>
    );
};

export default Contact1;