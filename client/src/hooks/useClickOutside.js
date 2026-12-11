import { useEffect } from "react";

const useClickOutside = (elRef, setShouldDisplay, toggleRef) => {
    useEffect(() => {
        const handleClick = (e) => {
            console.log(e.target);
            // if target is not a descendant of the element, we've clicked outside the element
            if ((elRef.current && !elRef.current.contains(e.target)) &&
                (toggleRef.current && !toggleRef.current.contains(e.target))) {
                console.log('clicked outside');
                setShouldDisplay(false);
            }
        }

        window.addEventListener('click', handleClick);

        return () => {
            window.removeEventListener('click', handleClick);
        }
    }, [elRef, setShouldDisplay])
}

export default useClickOutside;