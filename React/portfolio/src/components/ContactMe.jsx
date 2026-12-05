
import React, { useState } from 'react'

import {
    FaEnvelope,
    FaGithub,
    FaLinkedin,
    FaPaperPlane
} from 'react-icons/fa'

const ContactMe = ({ data }) => {

    const [form, setForm] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    })

    const [success, setSuccess] = useState('')

    function handleChange(e) {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        })

        setSuccess('')
    }

    function handleSubmit(e) {

        e.preventDefault()

        if (
            !form.name.trim() ||
            !form.email.trim() ||
            !form.subject.trim() ||
            !form.message.trim()
        ) {
            setSuccess('Please fill in all fields.')
            return
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

        if (!emailPattern.test(form.email)) {
            setSuccess('Please enter a valid email address.')
            return
        }

        const body =
            `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`

        const mailto =
            `mailto:${data.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`

        window.location.href = mailto

        setSuccess('Your email draft is ready. Please send it from your email application.')

    }

    return (

        <section className="container section-space">

            <div className="section-heading">
                <span>GET IN TOUCH</span>
                <h2>Contact Me</h2>
                <p>Have a project or opportunity? Let's connect.</p>
            </div>

            <div className="row g-4">

                <div className="col-lg-5">

                    <div className="contact-info-card h-100">

                        <h4>Let's Connect</h4>

                        <p>
                            Feel free to reach out for opportunities,
                            collaborations or professional discussions.
                        </p>

                        <div className="contact-detail">
                            <FaEnvelope />
                            <a href={`mailto:${data.email}`}>
                                {data.email}
                            </a>
                        </div>

                        <div className="contact-detail">
                            <FaGithub />
                            <a href={data.github} target="_blank" rel="noreferrer">
                                GitHub
                            </a>
                        </div>

                        <div className="contact-detail">
                            <FaLinkedin />
                            <a href={data.linkedin} target="_blank" rel="noreferrer">
                                LinkedIn
                            </a>
                        </div>

                    </div>

                </div>

                <div className="col-lg-7">

                    <form className="contact-form" onSubmit={handleSubmit}>

                        <div className="mb-3">
                            <label className="form-label">Your Name</label>

                            <input
                                type="text"
                                name="name"
                                className="form-control"
                                placeholder="Enter your name"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Email Address</label>

                            <input
                                type="email"
                                name="email"
                                className="form-control"
                                placeholder="Enter your email"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Subject</label>

                            <input
                                type="text"
                                name="subject"
                                className="form-control"
                                placeholder="Enter subject"
                                value={form.subject}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Message</label>

                            <textarea
                                name="message"
                                className="form-control"
                                rows="5"
                                placeholder="Write your message..."
                                value={form.message}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {success && (
                            <p role="status" className="form-feedback">
                                {success}
                            </p>
                        )}

                        <button type="submit" className="btn btn-primary">
                            Send Message <FaPaperPlane />
                        </button>

                    </form>

                </div>

            </div>

        </section>
    )
}

export default ContactMe
