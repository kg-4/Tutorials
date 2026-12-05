
import React from 'react'
import { FaCertificate, FaExternalLinkAlt } from 'react-icons/fa'

const Certificates = ({ data }) => {

    return (

        <section className="container section-space">

            <div className="section-heading">
                <span>MY ACHIEVEMENTS</span>
                <h2>Certificates</h2>
                <p>Courses, training and certifications</p>
            </div>

            <div className="row g-4">

                {data.length === 0 && (

                    <div className="col-12 text-center">
                        <p className="text-muted">
                            Certificates will be added soon.
                        </p>
                    </div>

                )}

                {data.map((cer, index) => (

                    <div className="col-md-6 col-lg-4" key={index}>

                        <div className="certificate-card h-100">

                            {cer.image ? (

                                <img
                                    src={cer.image}
                                    alt={cer.title}
                                    className="certificate-image"
                                />

                            ) : (

                                <div className="certificate-icon">
                                    <FaCertificate />
                                </div>

                            )}

                            <div className="p-4">

                                <small>{cer.organization}</small>

                                <h5>{cer.title}</h5>

                                <p>{cer.description}</p>

                                {cer.link && (

                                    <a
                                        href={cer.link}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn btn-outline-primary btn-sm"
                                    >
                                        View Certificate <FaExternalLinkAlt />
                                    </a>

                                )}

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </section>
    )
}

export default Certificates
