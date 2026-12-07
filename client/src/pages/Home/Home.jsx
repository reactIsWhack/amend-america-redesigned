import React from 'react'
import Intro from './Intro/Intro'
import AmendmentsBanner from './AmendmentsBanner/AmendmentsBanner'
import './Home.css';
import GetInvolved from './GetInvolved/GetInvolved';
import AmericanUpdateBanner from './AmericanUpdateBanner/AmericanUpdateBanner';

function Home() {
    return (
        <div className='home'>
            <Intro />
            <AmendmentsBanner />
            <GetInvolved />
            <AmericanUpdateBanner />
        </div>
    )
}

export default Home