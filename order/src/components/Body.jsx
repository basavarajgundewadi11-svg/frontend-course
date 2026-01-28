import React from 'react'
import "./body.css"
const Body = () => {
  return (
    <div>
        <div className='course-imgs'> 
            <img src="https://tda-website-assets.s3.ap-south-1.amazonaws.com/large_courses_d02ed3885a.png" alt="img" className='couse' />

            <div className="img">
                <img src="https://appx-content-v2.classx.co.in/paid_course3/2025-12-10-0.17034937978315512.jpeg" alt="img" className='couse' />
            </div>

        </div>
        <div className="hdmi">
            <div className="hd">
                <h1>Live Classes</h1>
            </div>
            <div className="hd2">
                <h3>View All</h3>
            </div>
        </div>
        
        <div className="main-container">
            <div className="main">
                <div className="live-img">
                    <img src="https://www.livingstongunclub.org/images/3gunsponsors/bgdefense.png" alt="defence" className='dp' />
                </div>

                <div className="head1">
                    <h4>CLASS:01:INTRODUCTION</h4>
                    <h5>AIR FORCE X & Y (01/2027) Super fast batch</h5>
                </div>
            </div>  
                 
        
             
            <div className="main">
                <div className="live-img">
                    <img src="https://www.livingstongunclub.org/images/3gunsponsors/bgdefense.png" alt="defence" className='dp' />
                </div>
                <div className="head1">
                    <h4>CLASS:02:CURRENT ELECTRICITY</h4>
                    <h5>AIR FORCE X & Y (01/2027) Super fast batch</h5>
                </div>
                
            </div> 
        </div>
            
    </div>
     
  )
}

export default Body
