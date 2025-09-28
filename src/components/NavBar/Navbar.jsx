import { list } from 'postcss';
import React, { useState } from 'react';
import Link from '../Link/Link';
import PropTypes from 'prop-types';
import { FiMenu ,  } from "react-icons/fi";
import { IoMdClose } from "react-icons/io";




const Navbar = () => {

      const [open ,setOpen] = useState(false) ;


    const routes = [{ id: 1, path: "/", name: "Home" }, { id: 2, path: "/about", name: "About" }, { id: 3, path: "/services", name: "Services" }, { id: 4, path: "/contact", name: "Contact" }, { id: 5, path: "/dashboard", name: "Dashboard" }];


    return (
        <nav className='text-block p-6  bg-yellow-200' >
              <div md:hidden onClick={()=>setOpen(!open)}>
                {
                    open === true ? <IoMdClose /> : <FiMenu className='text-xl ' /> 
                }
                
              </div>
           <ul className={`md:flex absolute  duration-1000
                  ${open ? 'top-16' : '-top-60'} md:static
            bg-yellow-200 px-6 `}>
             {
                routes.map(route => <Link  key={route.id} route = {route} ></Link> )
            }
           </ul>
        </nav>
    );
};

export default Navbar;