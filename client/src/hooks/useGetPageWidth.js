import { useEffect, useState } from "react";

const useGetPageWidth = (setWidthPixels) => {
    useEffect(() => {
        const handleResize = () => {
            setWidthPixels(window.innerWidth);
        };

        handleResize();
        // browser listens for resize event --> when the window is resized, update the width state
        window.addEventListener('resize', handleResize);

        // when the component unmounts, stop listening for the resize event
        return () => {
            window.removeEventListener('resize', handleResize);
        }
    }, [setWidthPixels])
}

export default useGetPageWidth;