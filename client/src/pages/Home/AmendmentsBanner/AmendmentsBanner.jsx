import React from 'react';
import votingGraphic from '../../../assets/amendmentMiniCards/voting.png';
import humanRightsGraphic from '../../../assets/amendmentMiniCards/human-rights.png';
import workerRightsGraphic from '../../../assets/amendmentMiniCards/worker-rights.png';
import { Link } from 'react-router';
import './AmendmentsBanner.css';

function AmendmentsBanner() {
    const cardData = [
        { graphic: votingGraphic, purpose: "Expands Voting Rights" },
        { graphic: humanRightsGraphic, purpose: "Protects Human Rights" },
        { graphic: workerRightsGraphic, purpose: "Enhances Worker Protections" },
    ]
    const miniAmendmentCards = cardData.map((cardItem, i) => <MiniAmendmentCard
        key={i}
        graphic={cardItem.graphic}
        purpose={cardItem.purpose}
    />)

    return (
        <div className='amendments-banner-container'>
            <h1 className='amendment-title'>Amendment XXVIII</h1>

            <h3 className='amendment-purpose'>
                A comprehensive constitutional amendment that addresses our country's greatest injustices
            </h3>

            <div className='amendments-mini-grid'>
                {miniAmendmentCards}
            </div>

            <Link to='/amendment'>
                <button className='black-btn'>The Amendment</button>
            </Link>
        </div>
    )
}

function MiniAmendmentCard({ graphic, purpose }) {
    return (
        <div className='mini-amendment-card'>
            <img src={graphic} />
            <p>{purpose}</p>
        </div>
    )
}

export default AmendmentsBanner