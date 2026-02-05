import React, { Children, Component } from 'react';
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from 'react-responsive-carousel';
import ClinicBg2 from "../assets/ClinicBg2.jpeg";
import Clinic2 from "../assets/Clinic2.jpeg";
import Clinic3 from "../assets/CLinic3.jpeg";

const DemoCarousel=({ children})=>{
    return(
       <div className='relative w-full h-screen overflow-hidden'>

            <Carousel  
            showArrows={false}
            showStatus={false} 
            showThumbs={false} 
            showIndicators={false}
            useKeyboardArrows={true}
            infiniteLoop={true}
            autoPlay 
            interval={3000} 
            transitionTime={1000}
            >
        
                <div>
                    <img src={ClinicBg2} className='h-screen sm:w-full pt-14' />
                  
                </div>
                <div>
                 <img src={Clinic2} className='h-screen lg:px-8 pt-14' />
                   
                </div>
                <div>
                   <img src={Clinic3} className='h-screen lg:px-8 pt-14' />
                   
                </div>

            </Carousel>

            <div className='absolute inset-0 flex items-center justify-center'>
                {children}
            </div>

         </div>
    )
}

export default DemoCarousel;