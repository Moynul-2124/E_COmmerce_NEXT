


'use client';
import { Carousel } from 'react-responsive-carousel';
import Image from 'next/image';
import 'react-responsive-carousel/lib/styles/carousel.min.css';

export default function HeroSlider() {
    const slides = [
        {
            image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9',
            title: "Fashion sale for women's",
            price: "$20.00",
        },  
        {
            image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f',
            title: 'Autumn Collection 2025',
            price: "$35.00",
        },
        {
            image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b',
            title: 'Summer Clearance',
            price: "$15.00",
        },
    ];

    return (
        <Carousel
            autoPlay
            infiniteLoop
            showThumbs={false}
            interval={4000}
            showStatus={false}
        >
            {slides.map((slide, index) => (
                <div key={index} className="relative">
                    <Image
                        src={slide.image}
                        alt={slide.title}
                        width={1280}
                        height={500}
                        className="object-cover w-full h-[500px]"
                    />
                    <div className="absolute left-10 top-1/3 text-left text-white">
                        <p className="text-xl">Starting at <strong>{slide.price}</strong></p>
                        <h2 className="text-4xl font-bold">{slide.title}</h2>
                        <button className="mt-4 px-4 py-2 bg-green-600 hover:bg-green-700 transition text-white font-semibold rounded">
                            Shop Now »
                        </button>
                    </div>
                </div>
            ))}
        </Carousel>
    );
}
