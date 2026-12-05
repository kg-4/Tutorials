
import React from 'react'

import {
    FaCode,
    FaLaptopCode,
    FaServer,
    FaDatabase,
    FaTools
} from 'react-icons/fa'

const icons = [
    FaCode,
    FaLaptopCode,
    FaServer,
    FaDatabase,
    FaTools
]

const Skills = ({ data }) => {

    return (

        <section className="container section-space">

            <div className="section-heading">
                <span>MY TECHNICAL EXPERTISE</span>
                <h2>My Skills</h2>
                <p>Technologies and tools I am learning and working with</p>
            </div>

            <div className="row g-4">

                {data.map((group, index) => {

                    const Icon = icons[index % icons.length]

                    return (

                        <div className="col-md-6 col-lg-4" key={index}>

                            <div className="skill-card h-100">

                                <div className="skill-icon">
                                    <Icon />
                                </div>

                                <h5>{group.category}</h5>

                                <div className="skill-tags">

                                    {group.items.map((skill, i) => (

                                        <span key={i}>
                                            {skill}
                                        </span>

                                    ))}

                                </div>

                            </div>

                        </div>

                    )
                })}

            </div>

        </section>
    )
}

export default Skills
