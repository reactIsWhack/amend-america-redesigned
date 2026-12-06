import React from 'react'
import constitutionImg from '../../../assets/home/constitution-img.png';
import './Intro.css';

function Intro() {
    return (
        <div className='intro-container'>
            <div className='intro-text'>
                <p className='intro-title'>What if government actually worked for you?</p>
                <p className='intro-description'>Dark money is in politics; corporations have the same rights as people; mass media is a propaganda machine. The dysfunction is part of the design.
                    A comprehensive constitutional amendment is the only path forward.  </p>
                <button className='black-btn'>Learn more</button>
            </div>
            <img className='constitution-img' src={constitutionImg} />
        </div>
    )
}

export default Intro