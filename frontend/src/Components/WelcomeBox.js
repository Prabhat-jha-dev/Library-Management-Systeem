import React from 'react'
import './WelcomeBox.css'

function WelcomeBox() {
    return (
        <div className='welcome-box'>
            <p className='welcome-kicker'>City Central Public Library</p>
            <p className='welcome-title'>Welcome to a Better Reading Experience</p>
            <p className='welcome-message'>Discover books, reserve titles, and manage your library journey in one place.</p>
            <div className='welcome-metrics'>
                <span>20+ Featured Books</span>
                <span>Member Dashboard</span>
                <span>Issue and Return Tracking</span>
            </div>
        </div>
    )
}

export default WelcomeBox
