



import React from 'react';

const page = async ({ params }) => {

    const { sima } = await params


    const dhon = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/topics/${sima}`)

    const mon = await dhon.json()

    return (
        <div>
            <div>



                {mon?.availability}

            </div>
        </div>
    );
};

export default page;