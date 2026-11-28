import React, { useState } from 'react'
import './nav.css'

// Icons
import { IoHome } from "react-icons/io5";                  // بيت واضح
import { FaUserAlt } from "react-icons/fa";               // مستخدم
import { FaBookOpen } from "react-icons/fa";              // كتاب مفتوح (Services)
import { MdHomeRepairService } from "react-icons/md";     // Projects
import { FaAward } from "react-icons/fa";                 // Papers / Award
import { MdOutlineContactMail } from "react-icons/md";    // Contact

function Nav() {
  const [activeNav, setActiveNav] = useState("#");

  return (
    <nav>
      <a 
        href="#" 
        className={activeNav === "#" ? "active" : ""} 
        onClick={() => setActiveNav('#')}
        title="Home"
      >
        <IoHome />
      </a>

      <a 
        href="#about" 
        className={activeNav === "#about" ? "active" : ""} 
        onClick={() => setActiveNav('#about')}
        title="About"
      >
        <FaUserAlt />
      </a>

      <a 
        href="#services" 
        className={activeNav === "#services" ? "active" : ""} 
        onClick={() => setActiveNav('#services')}
        title="Services"
      >
        <FaBookOpen />
      </a>

      <a 
        href="#projects" 
        className={activeNav === "#projects" ? "active" : ""} 
        onClick={() => setActiveNav('#projects')}
        title="Projects"
      >
        <MdHomeRepairService />
      </a>

      <a 
        href="#papers" 
        className={activeNav === "#papers" ? "active" : ""} 
        onClick={() => setActiveNav('#papers')}
        title="Papers"
      >
        <FaAward />
      </a>

      <a 
        href="#contact" 
        className={activeNav === "#contact" ? "active" : ""} 
        onClick={() => setActiveNav('#contact')}
        title="Contact"
      >
        <MdOutlineContactMail />
      </a>
    </nav>
  )
}

export default Nav;
