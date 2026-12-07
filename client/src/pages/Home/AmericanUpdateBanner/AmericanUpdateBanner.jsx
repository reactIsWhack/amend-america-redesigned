import React from 'react'
import './AmericanUpdateBanner.css';
import moneyPoliticsGraphic from '../../../assets/americanUpdateHeros/money-politics.png';
import genericGraphic from '../../../assets/americanUpdateHeros/generic.png';
import AmericanUpdateCard from '../../../components/AmericanUpdate/AmericanUpdateCard';

function AmericanUpdateBanner() {
    const articleData = [
        {
            hero: moneyPoliticsGraphic,
            title: "Money in Politics",
            date: {
                month: "November",
                day: 6,
                year: 2026
            },
            isReading: false
        },
        {
            hero: genericGraphic,
            title: "Real Change IS Possible: Three Ways to Update the Constitution",
            date: {
                month: "October",
                day: 7,
                year: 2026
            },
            isReading: false
        }
    ]
    const articlesJSX = articleData.map((articleCard, i) => {
        return <AmericanUpdateCard
            key={i}
            hero={articleCard.hero}
            title={articleCard.title}
            date={articleCard.date}
            isReading={articleCard.isReading}
        />
    })

    return (
        <div className='american-update-banner-container'>
            <div className='american-update-content'>
                <h1>The American Update</h1>

                <div className='article-cards'>
                    {articlesJSX}
                </div>
            </div>
        </div>
    )
}

export default AmericanUpdateBanner