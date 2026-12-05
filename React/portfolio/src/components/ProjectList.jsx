
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

import {
    FaGithub,
    FaExternalLinkAlt,
    FaArrowRight
} from 'react-icons/fa'

const ProjectList = ({ data }) => {

    const [activeCategory, setActiveCategory] = useState('All')

    const categories = [
        'All',
        ...new Set(data.map(project => project.category))
    ]

    const filteredProjects = activeCategory === 'All'
        ? data
        : data.filter(project => project.category === activeCategory)

    return (

        <section className="container section-space">

            <div className="section-heading">
                <span>MY RECENT WORK</span>
                <h2>My Projects</h2>
                <p>Some projects I have developed and worked on</p>
            </div>

            <div className="project-filters">

                {categories.map((category, index) => (

                    <button
                        key={index}
                        className={activeCategory === category ? 'active' : ''}
                        onClick={() => setActiveCategory(category)}
                    >
                        {category}
                    </button>

                ))}

            </div>

            <div className="row g-4">

                {filteredProjects.map((pro) => (

                    <div className="col-md-6 col-lg-4" key={pro.id}>

                        <div className="project-card h-100">

                            <img
                                src={pro.image}
                                alt={pro.title}
                                className="project-img"
                            />

                            <div className="project-body">

                                <span className="project-category">
                                    {pro.category}
                                </span>

                                <h5>{pro.title}</h5>

                                <p>{pro.shortDescription}</p>

                                <div className="skill-tags">

                                    {pro.technologies.map((tech, index) => (

                                        <span key={index}>
                                            {tech}
                                        </span>

                                    ))}

                                </div>

                                <div className="project-actions">

                                    <Link
                                        to={`/projects/${pro.id}`}
                                        className="btn btn-primary btn-sm"
                                    >
                                        View Details <FaArrowRight />
                                    </Link>

                                    {pro.githubLink && (

                                        <a
                                            href={pro.githubLink}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="project-icon"
                                            aria-label="GitHub"
                                        >
                                            <FaGithub />
                                        </a>

                                    )}

                                    {pro.liveLink && (

                                        <a
                                            href={pro.liveLink}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="project-icon"
                                            aria-label="Live Demo"
                                        >
                                            <FaExternalLinkAlt />
                                        </a>

                                    )}

                                </div>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </section>
    )
}

export default ProjectList
