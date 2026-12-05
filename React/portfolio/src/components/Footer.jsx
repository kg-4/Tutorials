
import React from 'react'

import {
    FaGithub,
    FaLinkedin,
    FaArrowUp
} from 'react-icons/fa'

const Footer = ({ data }) => {

    return (

        <footer className="portfolio-footer">

            <div className="container">

                <div className="row align-items-center g-3">

                    <div className="col-md-6">

                        <h4>Komal<span>.</span></h4>

                        <p>
                            Building skills, exploring technology
                            and creating meaningful projects.
                        </p>

                    </div>

                    <div className="col-md-6 text-md-end">

                        <div className="footer-social">

                            <a href={data.github} target="_blank" rel="noreferrer">
                                <FaGithub />
                            </a>

                            <a href={data.linkedin} target="_blank" rel="noreferrer">
                                <FaLinkedin />
                            </a>

                            <a href="#home" aria-label="Back to top">
                                <FaArrowUp />
                            </a>

                        </div>

                    </div>

                </div>

                <hr />

                <p className="text-center mb-0">
                    © {new Date().getFullYear()} Komal Gajbhiye.
                    All Rights Reserved.
                </p>

            </div>

        </footer>
    )
}

export default Footer
