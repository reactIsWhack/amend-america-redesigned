import React from 'react'
import getInvolvedGraphic from '../../../assets/home/get-involved.png';
import './GetInvolved.css';

function GetInvolved() {
    const involvementSuggestions = [
        {
            heading: "Volunteer",
            desc: "Check on our list of open roles to see how you can make an impact"
        },
        {
            heading: "Education",
            desc: "Check out our educational resources to increase your civic skills"
        },
        {
            heading: "Donate",
            desc: "Any amount counts! Your donation will go along way towards making the amendment a reality"
        }
    ]
    const involvementSuggestionsJSX = involvementSuggestions.map((involvementSuggestion, i) => {
        return <InvolvementSuggestion key={i} heading={involvementSuggestion.heading} description={involvementSuggestion.desc} />
    })

    return (
        <div className='get-involved-container'>
            <div className='sections-container'>
                <div className='left-section'>
                    <h1>How to get involved</h1>

                    {involvementSuggestionsJSX}
                </div>
                <img src={getInvolvedGraphic} />
            </div>
        </div>
    )
}

function InvolvementSuggestion({ heading, description }) {
    return (
        <div className='involvement-instruction'>
            <h3>{heading}</h3>

            <p>{description}</p>
        </div>
    )
}

export default GetInvolved