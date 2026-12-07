import React from 'react';
import './AmericanUpdateCard.css';

function AmericanUpdateCard({ hero, title, date, isReading }) {
    return (
        <div className='american-update-card'>
            <img src={hero} />

            <div className='article-info'>
                <h3 className='title'>{title}</h3>
                <h4 className='date'>{date.month} {date.day}, {date.year}</h4>

                <h3 className='status'>{isReading ? "Continue Reading" : "Start Reading"}</h3>
            </div>
        </div>
    )
}

export default AmericanUpdateCard