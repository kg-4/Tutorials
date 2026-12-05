
import './App.css'

import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Header from './components/Header'
import PersonalInfo from './components/PersonalInfo'
import Skills from './components/Skills'
import ProjectList from './components/ProjectList'
import ProjectDetails from './components/ProjectDetails'
import Certificates from './components/Certificates'
import ContactMe from './components/ContactMe'
import Footer from './components/Footer'

import {
    personalInfo,
    projectsList,
    certificates,
    skills,
    contactInfo
} from './data'

function Home({ darkMode, setDarkMode }) {

    return (
        <>
            <Navbar
                darkMode={darkMode}
                setDarkMode={setDarkMode}
            />

            <main>
                <section id="home">
                    <Header data={personalInfo} />
                </section>

                <section id="about">
                    <PersonalInfo data={personalInfo} />
                </section>

                <section id="skills">
                    <Skills data={skills} />
                </section>

                <section id="projects">
                    <ProjectList data={projectsList} />
                </section>

                <section id="certificates">
                    <Certificates data={certificates} />
                </section>

                <section id="contact">
                    <ContactMe data={contactInfo} />
                </section>
            </main>

            <Footer data={contactInfo} />
        </>
    )
}

function App() {

    const [darkMode, setDarkMode] = useState(true)

    useEffect(() => {
        document.body.className = darkMode
            ? 'dark-theme'
            : 'light-theme'

        return () => {
            document.body.className = ''
        }
    }, [darkMode])

    return (
        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={
                        <Home
                            darkMode={darkMode}
                            setDarkMode={setDarkMode}
                        />
                    }
                />

                <Route
                    path="/projects/:id"
                    element={
                        <ProjectDetails data={projectsList} />
                    }
                />

            </Routes>

        </BrowserRouter>
    )
}

export default App
