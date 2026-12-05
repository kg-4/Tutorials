
import React from 'react'
import { useParams, Link } from 'react-router-dom'

const ProjectDetails = ({ data }) => {

    const { id } = useParams()

    const project = data.find(
        item => item.id === Number(id)
    )

    if (!project) {

        return (

            <div className="container section-space text-center">

                <h2>Project Not Found</h2>

                <Link to="/" className="btn btn-primary">
                    Back to Home
                </Link>

            </div>

        )
    }

    return (

        <section className="container section-space">

            <Link to="/#projects" className="btn btn-outline-primary mb-4">
                Back to Projects
            </Link>

            <div className="portfolio-card">

                <img
                    src={project.image}
                    alt={project.title}
                    className="details-image"
                />

                <h2 className="mt-4">{project.title}</h2>

                <span className="project-category">
                    {project.category}
                </span>

                <p className="mt-4">{project.description}</p>

                <h5>Technologies Used</h5>

                <div className="skill-tags mb-4">

                    {project.technologies.map((tech, index) => (
                        <span key={index}>{tech}</span>
                    ))}

                </div>

                {project.githubLink && (
                    <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-dark me-2"
                    >
                        GitHub
                    </a>
                )}

                {project.liveLink && (
                    <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-primary"
                    >
                        Live Demo
                    </a>
                )}

            </div>

        </section>
    )
}

export default ProjectDetails
