import React, { useEffect, useRef, useState } from 'react';
import './Navbar.css';
import logo from '../../assets/nav/logo.png'
import { Link } from 'react-router';
import useGetPageWidth from '../../hooks/useGetPageWidth';
import burger from '../../assets/nav/sort.svg';
import close from '../../assets/nav/close.svg';
import useClickOutside from '../../hooks/useClickOutside';

function Navbar() {
    const [pageWidthPixels, setPageWidthPixels] = useState(0);
    const [renderBurgerContent, setRenderBurgerContent] = useState(false);
    const burgerRef = useRef(null);
    const largeDropdownRef = useRef(null);
    const smallDropdownRef = useRef(null);

    // rendering constants
    const hamburgerThreshold = 1300; // minimum page with needed to render navbar right content/maximum page width to render hamburger
    const leftContentThreshold = 620; // minimum page with needed to render problem/amendment links
    const americanUpdateThreshold = 870; // minimum page with needed to render american update link

    const handleBurgerClick = () => {
        setRenderBurgerContent(!renderBurgerContent);
    }

    const handleLinkClick = (e) => {
        const link = e.target.closest('a');
        if (link)
            setTimeout(() => setRenderBurgerContent(false), 0.5)
    }

    useGetPageWidth(setPageWidthPixels);
    useClickOutside(largeDropdownRef, setRenderBurgerContent, burgerRef);
    useClickOutside(smallDropdownRef, setRenderBurgerContent, burgerRef);

    return (
        <nav className='navbar' onClick={handleLinkClick}>
            <div className='left-content'>
                <Link to='/'> <img src={logo} /></Link>
                {pageWidthPixels >= leftContentThreshold && <LeftNavContent />}
                {pageWidthPixels >= americanUpdateThreshold && <AmericanUpdateLink />}
            </div>
            {pageWidthPixels >= hamburgerThreshold ?
                <div className='right-nav-content'>
                    <RightNavContent />
                </div> :
                <div className='burger-container' onClick={handleBurgerClick} ref={burgerRef}>
                    {renderBurgerContent ? <img src={close} className='close' /> : <img src={burger} className='burger' />}
                    {renderBurgerContent && pageWidthPixels > leftContentThreshold && <SmallBurgerDropdown
                        pageWidthPixels={pageWidthPixels}
                        leftContentThreshold={leftContentThreshold}
                        americanUpdateThreshold={americanUpdateThreshold}
                        smallDropdownRef={smallDropdownRef}
                    />}
                </div>
            }
            {renderBurgerContent && pageWidthPixels <= leftContentThreshold &&
                <LargeBurgerDropdown
                    largeDropdownRef={largeDropdownRef}
                />}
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
    return <Link to='/american-update'>The American Update</Link>
}

function LeftNavContent() {
    return (
        <>
            <Link to='/amendment'>The Amendment</Link>
            <Link to='/problem'>The Problem</Link>
        </>
    )
}

function SmallBurgerDropdown({ pageWidthPixels, leftContentThreshold, americanUpdateThreshold, smallDropdownRef }) {
    return (
        <div className='burger-right-nav-content' ref={smallDropdownRef}>
            {pageWidthPixels < leftContentThreshold && <LeftNavContent />}
            {pageWidthPixels < americanUpdateThreshold && <AmericanUpdateLink />}
            <RightNavContent />
        </div>
    )
}

function LargeBurgerDropdown({ largeDropdownRef }) {
    return (
        <div className='large-burger-dropdown' ref={largeDropdownRef}>
            <LeftNavContent />
            <AmericanUpdateLink />
            <RightNavContent />
        </div>
    )
}

export default Navbar