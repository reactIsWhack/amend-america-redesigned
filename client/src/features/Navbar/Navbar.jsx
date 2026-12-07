import React, { useState } from 'react';
import './Navbar.css';
import logo from '../../assets/nav/logo.png'
import { Link } from 'react-router';
import useGetPageWidth from '../../hooks/useGetPageWidth';
import burger from '../../assets/nav/sort.svg';
import close from '../../assets/nav/close.svg';

function Navbar() {
    const [pageWidthPixels, setPageWidthPixels] = useState(0);
    const [renderBurgerContent, setRenderBurgerContent] = useState(false);
    useGetPageWidth(setPageWidthPixels);

    // rendering constants
    const hamburgerThreshold = 1300; // minimum page with needed to render navbar right content/maximum page width to render hamburger
    const leftContentThreshold = 620; // minimum page with needed to render problem/amendment links
    const americanUpdateThreshold = 870; // minimum page with needed to render american update link

    const handleBurgerClick = () => {
        setRenderBurgerContent(!renderBurgerContent);
    }

    return (
        <nav className='navbar'>
            <div className='left-content'>
                <Link to='/'> <img src={logo} /></Link>
                {pageWidthPixels >= leftContentThreshold && <LeftNavContent />}
                {pageWidthPixels >= americanUpdateThreshold && <AmericanUpdateLink />}
            </div>
            {pageWidthPixels >= hamburgerThreshold ?
                <div className='right-nav-content'>
                    <RightNavContent />
                </div> :
                <div className='burger-container' onClick={handleBurgerClick}>
                    {renderBurgerContent ? <img src={close} className='close' /> : <img src={burger} className='burger' />}
                    {renderBurgerContent && pageWidthPixels > leftContentThreshold && <SmallBurgerDropdown
                        pageWidthPixels={pageWidthPixels}
                        leftContentThreshold={leftContentThreshold}
                        americanUpdateThreshold={americanUpdateThreshold}
                    />}
                </div>
            }
            {renderBurgerContent && pageWidthPixels <= leftContentThreshold && <LargeBurgerDropdown />}
        </nav>
    )
}

function RightNavContent() {
    return (
        <>
            <Link to='/follow-us'>Follow Us</Link>
            <Link to='/about'>About</Link>
            <button className='nav-join-btn black-btn'>Join Us</button>
        </>
    )
}

function AmericanUpdateLink() {
    return <>
        <Link to='/american-update'>The American Update</Link>
    </>
}

function LeftNavContent() {
    return (
        <>
            <Link to='/amendment'>The Amendment</Link>
            <Link to='/problem'>The Problem</Link>
        </>
    )
}

function SmallBurgerDropdown({ pageWidthPixels, leftContentThreshold, americanUpdateThreshold }) {
    return (
        <div className='burger-right-nav-content'>
            {pageWidthPixels < leftContentThreshold && <LeftNavContent />}
            {pageWidthPixels < americanUpdateThreshold && <AmericanUpdateLink />}
            <RightNavContent />
        </div>
    )
}

function LargeBurgerDropdown() {
    return (
        <div className='large-burger-dropdown'>
            <LeftNavContent />
            <AmericanUpdateLink />
            <RightNavContent />
        </div>
    )
}

export default Navbar