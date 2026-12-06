import React from 'react'
import Intro from './Intro/Intro'
import AmendmentsBanner from './AmendmentsBanner/AmendmentsBanner'
import './Home.css';

function Home() {
    return (
        <div className='home'>
            <Intro />
            <AmendmentsBanner />
        </div>
    )
}

export default Home