
import React, { useEffect, useState } from 'react'
import user from '../assets/user.jpg'

import {
    FaGithub,
    FaLinkedin,
    FaDownload,
    FaArrowRight
} from 'react-icons/fa'

const Header = ({ data }) => {

    const [roleIndex, setRoleIndex] = useState(0)
    const [displayText, setDisplayText] = useState('')
    const [deleting, setDeleting] = useState(false)

    useEffect(() => {

        const currentRole = data.roles[roleIndex]

        const speed = deleting ? 50 : 100

        const timer = setTimeout(() => {

            if (!deleting) {

                setDisplayText(currentRole.substring(0, displayText.length + 1))

                if (displayText.length === currentRole.length) {
                    setTimeout(() => setDeleting(true), 900)
                }

            } else {

                setDisplayText(currentRole.substring(0, displayText.length - 1))

                if (displayText.length === 0) {
                    setDeleting(false)
                    setRoleIndex((roleIndex + 1) % data.roles.length)
                }

            }

        }, speed)

        return () => clearTimeout(timer)

    }, [displayText, deleting, roleIndex, data.roles])

    return (

        <div className="hero-section container">

            <div className="row align-items-center">

                <div className="col-lg-7 hero-content">

                    <p className="hero-greeting">
                        Hello, I'm
                    </p>

                    <h1>
                        {data.name}
                    </h1>

                    <h3>
                        I'm a <span>{displayText}</span>
                        <span className="typing-cursor">|</span>
                    </h3>

                    <p className="hero-description">
                        {data.about}
                    </p>

                    <div className="hero-buttons">

                        <a href="#projects" className="btn btn-primary">
                            View My Projects <FaArrowRight />
                        </a>

                        <a
                            href="/Komal-Resume.pdf"
                            download
                            className="btn btn-outline-light"
                        >
                            <FaDownload /> Download Resume
                        </a>

                        <a href="#contact" className="btn btn-outline-info">
                            Contact Me
                        </a>

                    </div>

                    <div className="hero-social">

                        <a href={data.github} target="_blank" rel="noreferrer">
                            <FaGithub />
                        </a>

                        <a href={data.linkedin} target="_blank" rel="noreferrer">
                            <FaLinkedin />
                        </a>

                    </div>

                </div>

                <div className="col-lg-5 text-center hero-image-container">

                    <div className="hero-image-border">

                        <img
                            src={user}
                            alt={data.name}
                            className="hero-image"
                        />

                    </div>

                </div>

            </div>

        </div>
    )
}

export default Header
