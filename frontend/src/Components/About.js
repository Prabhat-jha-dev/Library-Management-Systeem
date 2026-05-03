import React from 'react'
import './About.css'

function About() {
    return (
        <div className='about-box' id='about'>
            <h2 className="about-title">About the Library</h2>
            <div className="about-data">
                <div className="about-img">
                    <img src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80" alt="Library shelves" />
                </div>
                <div>
                    <p className="about-text">
                        Our library is a welcoming learning space for students, parents, and lifelong readers.
                        We maintain a balanced collection across fiction, self-help, academics, and technology,
                        and we continuously add titles requested by members.<br/>
                        <br/>
                        With digital member management, issue-return tracking, and reservation support,
                        we make borrowing simple and transparent. Staff can quickly add books and members,
                        while readers can track current and past transactions from their dashboard.<br/>
                        <br/>
                        We also run reading challenges, quiz events, and orientation sessions to build
                        stronger reading habits and improve information literacy across our community.<br/>
                        <br/>
                        Have suggestions for new books or programs? We would love to hear from you.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default About
