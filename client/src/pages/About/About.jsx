import React from 'react'
import Mission from './Mission/Mission'
import './About.css';

function About() {
    return (
        <div className='about-page'>
            <h1 className='about-page-title'>About Amend America</h1>
            <Mission />
        </div>
    )
}

export default About