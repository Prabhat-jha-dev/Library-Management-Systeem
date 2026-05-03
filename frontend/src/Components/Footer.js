import React from 'react'
import './Footer.css'
import { Link } from 'react-router-dom'

import TwitterIcon from '@material-ui/icons/Twitter';
import LinkedInIcon from '@material-ui/icons/LinkedIn';
import TelegramIcon from '@material-ui/icons/Telegram';
import InstagramIcon from '@material-ui/icons/Instagram';

function Footer() {
    return (
        <div className='footer' id='contact'>
            <div>
                <div className='footer-data'>
                    <div className="contact-details">
                        <h1>Contact Us</h1>
                        <p>City Central Public Library</p>
                        <p>Bengaluru-560045</p>
                        <p>India</p>
                        <p><b>Email:</b> hello@citycentrallibrary.org</p>
                        <p><b>Phone:</b> +91 891 245 6123</p>
                    </div>
                    <div className='usefull-links'>
                        <h1>Useful Links</h1>
                        <Link to='/'>Home</Link>
                        <Link to='/books'>Browse Books</Link>
                        <a href='#updates'>Latest Updates</a>
                        <a href='#about'>About Library</a>
                    </div>
                    <div className='librarian-details'>
                        <h1>Librarian</h1>
                        <p><b>Mr. Prabhat Kumar</b></p>
                        <p>M.Lib.I.Sc, Information Services</p>
                        <p>Office Hours: 9:00 AM - 6:00 PM</p>
                        <p>Contact: +91 891 245 6126</p>
                    </div>
                </div>
                <div className="contact-social" >
                    <a href='https://twitter.com' target='_blank' rel='noreferrer' className='social-icon'><TwitterIcon style={{ fontSize: 34,color:"rgb(235,83,75)"}} /></a>
                    <a href='https://www.linkedin.com' target='_blank' rel='noreferrer' className='social-icon'><LinkedInIcon style={{ fontSize: 34,color:"rgb(235,83,75)"}} /></a>
                    <a href='https://telegram.org' target='_blank' rel='noreferrer' className='social-icon'><TelegramIcon style={{ fontSize: 34,color:"rgb(235,83,75)"}} /></a>
                    <a href='https://www.instagram.com' target='_blank' rel='noreferrer' className='social-icon'><InstagramIcon style={{ fontSize: 34,color:"rgb(235,83,75)"}} /></a>
                </div>
            </div>
            <div className='copyright-details'>
                <p className='footer-copyright'>&#169; 2026 City Central Public Library. All rights reserved.<br /><span>Built for better reading communities.</span></p>
            </div>
        </div>
    )
}

export default Footer