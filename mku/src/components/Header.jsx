import React, { useState, useEffect } from "react";

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 900);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 900);
            setActiveDropdown(null);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // Prevent background scrolling when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.classList.add('no-scroll');
        } else {
            document.body.classList.remove('no-scroll');
        }
        // Cleanup on unmount
        return () => document.body.classList.remove('no-scroll');
    }, [isMobileMenuOpen]);

    const toggleMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const handleMouseEnter = (name) => {
        if (!isMobile) setActiveDropdown(name);
    };

    const handleMouseLeave = () => {
        if (!isMobile) setActiveDropdown(null);
    };

    const toggleDropdown = (name, e) => {
        if (isMobile) {
            e.preventDefault();
            setActiveDropdown(activeDropdown === name ? null : name);
        }
    };

    const renderDropdown = (name, label, items) => (
        <li
            className="dropdown"
            onMouseEnter={() => handleMouseEnter(name)}
            onMouseLeave={handleMouseLeave}
            key={name}
        >
            <a href="#" onClick={(e) => toggleDropdown(name, e)}>
                {label}
            </a>

            <ul className={`dropdown-menu ${activeDropdown === name ? "show" : ""}`}>
                {items.map((item, i) => (
                    <li key={i}>
                        <a href={item.link}>{item.label}</a>
                    </li>
                ))}
            </ul>
        </li>
    );

    return (
        <>
            <div className="top-header">
                <div className="container top-flex">
                    <div>📞 +61401900080</div>
                    <div>✉️ melnudi@gmail.com</div>
                </div>
            </div>

            <header className="main-header">
                <div className="container nav-container">
                    <div className="logo">
                        <a href="https://mks.org.au/">
                            <img
                                src="https://mks.org.au/wp-content/uploads/2024/04/cropped-imageedit_5_5825360215.png"
                                alt="Melbourne Kannada Sangha"
                            />
                        </a>
                    </div>

                    <div className="menu-toggle" onClick={toggleMenu}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>

                    <nav className={`nav-menu ${isMobileMenuOpen ? "active" : ""}`}>
                        <ul>
                            <li>
                                <a href="https://mks.org.au/">Home</a>
                            </li>

                            {renderDropdown("about", "About", [
                                { label: "Committee Members", link: "https://mks.org.au/committee-members-2/" }
                            ])}

                            {renderDropdown("events", "Events", [
                                { label: "Upcoming Events", link: "https://mks.org.au/upcoming-events-2/" },
                                { label: "Past Events", link: "https://mks.org.au/past-events-2/" }
                            ])}

                            {renderDropdown("news", "News", [
                                { label: "Facebook Feed", link: "https://mks.org.au/facebook-feed/" }
                            ])}

                            {renderDropdown("projects", "Projects", [
                                { label: "Kannada Bhavana Projects", link: "https://mks.org.au/kannada-bhavana-projects/" },
                                { label: "Kannada Bhavana", link: "https://mks.org.au/kannada-bhavana-2/" }
                            ])}

                            {renderDropdown("library", "Library", [
                                { label: "Kannada Class", link: "https://mks.org.au/kannada-class-2/" },
                                { label: "Book Reading Club", link: "https://mks.org.au/book-reading-club-2/" }
                            ])}

                            {renderDropdown("memberships", "Memberships", [
                                { label: "Annual Membership Form", link: "https://mks.org.au/annual-membership-form/" },
                                { label: "Life Memberships Form", link: "https://mks.org.au/life-memberships-form/" },
                                { label: "Life Membership Lists", link: "https://mks.org.au/life-membership-lists/" }
                            ])}

                            <li><a href="https://mks.org.au/melnudi-2/">Melnudi</a></li>
                            <li><a href="https://mks.org.au/sponsors-2/">Sponsors</a></li>
                            <li><a href="https://mks.org.au/gallery/">Gallery</a></li>
                            <li><a href="https://mks.org.au/contact-us/">Contact Us</a></li>
                        </ul>
                    </nav>
                </div>
            </header>
        </>
    );
};

export default Header;
