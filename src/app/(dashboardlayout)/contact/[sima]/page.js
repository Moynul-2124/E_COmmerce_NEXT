



import React from 'react';

const page = async ({ params }) => {

    const { sima } = await params


    const dhon = await fetch(`http://localhost:3008/topics/${sima}`)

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