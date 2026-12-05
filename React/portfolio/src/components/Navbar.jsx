
import React from 'react'
import { Link } from 'react-router-dom'

import {
    FaMoon,
    FaSun,
    FaCode
} from 'react-icons/fa'

const Navbar = ({ darkMode, setDarkMode }) => {

    const navItems = [
        { name: "Home", link: "#home" },
        { name: "About", link: "#about" },
        { name: "Skills", link: "#skills" },
        { name: "Projects", link: "#projects" },
        { name: "Certificates", link: "#certificates" },
        { name: "Contact", link: "#contact" }
    ]

    return (
        <nav className="navbar navbar-expand-lg portfolio-navbar sticky-top">

            <div className="container">

                <Link className="navbar-brand fw-bold" to="/">
                    <FaCode className="me-2" />
                    Komal<span>.</span>
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#portfolioNav"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div
                    className="collapse navbar-collapse"
                    id="portfolioNav"
                >

                    <ul className="navbar-nav ms-auto align-items-lg-center">

                        {navItems.map((item, index) => (
                            <li className="nav-item" key={index}>

                                <a
                                    className="nav-link"
                                    href={item.link}
                                >
                                    {item.name}
                                </a>

                            </li>
                        ))}

                        <li className="nav-item ms-lg-3">

                            <button
                                className="theme-button"
                                onClick={() => setDarkMode(!darkMode)}
                                aria-label="Toggle theme"
                            >
                                {darkMode ? <FaSun /> : <FaMoon />}
                            </button>

                        </li>

                    </ul>

                </div>

            </div>

        </nav>
    )
}

export default Navbar
