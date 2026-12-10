import { useState, useEffect } from "react";

export const useScrollToTop = ( ) => {
    const [showScrollTop, setshowScrollTop] = useState(false);

    useEffect(() => {
        // html öğesiyle yumuşak kaydırma öğesi ekler
        document.documentElement.style.scrollBehavior = 'smooth';

        const handleScroll = () => {
            setshowScrollTop(window.scrollY > 400);
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);

            // Bileşen kaldırıldığında yumuşak kaydırmayı temizler
            document.documentElement.style.scrollBehavior = 'auto';
        };
    }, []);

    return showScrollTop;
};