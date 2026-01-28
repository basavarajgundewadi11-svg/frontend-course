import React from 'react'
import "./nav.css"
const Nav = () => {
  return (
    <div>
        <div className="nav">
            <div className="logo">
                <img src="https://www.livingstongunclub.org/images/3gunsponsors/bgdefense.png" alt="defence" />
                <div className="head">
                    <h1>BG-DEFENCE <br />CLASSES</h1>
                </div>
               <div className="ins">
                 <div className="qoute">
                    <h1>"Either I will come back after hoisting the Tricolor,<br /> or <br />I will come back wrapped in it"</h1>
                </div>
               </div>
            </div>
            <div className="options">
                <ol>
                   <div className="dad">
                     <div className="box">
                        <div className="home">
                        <img src="https://cdn-icons-png.flaticon.com/512/25/25694.png" alt="hm" className='hom' />
                        </div>
                        <li>Home</li>
                    </div>
                    <div className="box2">
                        <div className="cour">
                            <img src="https://www.shutterstock.com/image-vector/online-library-icon-simple-solid-600nw-2194973873.jpg" alt="cs" className='co' />
                        </div>
                        <li>My courses</li>
                    </div>
                    <div className="box3">
                        <div className="serch">
                            <img src="https://cdn-icons-png.flaticon.com/512/8388/8388314.png" alt="sh" className='ser'/>
                        </div>
                        <li>Search</li>
                    </div>
                    <div className="downl">
                        <div className="dow">
                            <img src="https://static.thenounproject.com/png/976339-200.png" alt="dd" className='ld'/>
                        </div>
                          <li>downloads</li>
                    </div>
                   </div>
                  
                    
                </ol>
            </div>
      
        </div>
      
    </div>
  )
}

export default Nav
