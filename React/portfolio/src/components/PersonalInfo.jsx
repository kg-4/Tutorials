
import React from 'react'

import {
    FaGraduationCap,
    FaLightbulb,
    FaBullseye,
    FaMapMarkerAlt
} from 'react-icons/fa'

const PersonalInfo = ({ data }) => {

    return (

        <section className="container section-space">

            <div className="section-heading">
                <span>GET TO KNOW ME</span>
                <h2>About Me</h2>
                <p>My background, education and interests</p>
            </div>

            <div className="row g-4">

                <div className="col-lg-6">

                    <div className="portfolio-card h-100">

                        <h4>Hello, I'm {data.name}</h4>

                        <p>{data.about}</p>

                        <p>
                            <FaMapMarkerAlt className="me-2 text-primary" />
                            {data.location}
                        </p>

                        <h5 className="mt-4">Career Goal</h5>

                        <p>{data.goal}</p>

                    </div>

                </div>

                <div className="col-lg-6">

                    <div className="portfolio-card h-100">

                        <h4>
                            <FaGraduationCap className="me-2 text-primary" />
                            Education
                        </h4>

                        {data.education.map((edu, index) => (

                            <div className="education-item" key={index}>

                                <h6>{edu.degree}</h6>

                                <p>{edu.institution}</p>

                                <small>{edu.location}</small>

                            </div>

                        ))}

                    </div>

                </div>

                <div className="col-lg-12">

                    <div className="portfolio-card">

                        <h4>
                            <FaLightbulb className="me-2 text-primary" />
                            Areas of Interest
                        </h4>

                        <div className="interest-list">

                            {data.interests.map((interest, index) => (

                                <span key={index}>
                                    {interest}
                                </span>

                            ))}

                        </div>

                    </div>

                </div>

            </div>

        </section>
    )
}

export default PersonalInfo
