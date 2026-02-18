import React from "react";


const UpcomingEvents = () => {
    return (
        <section className="upcoming-section">

            {/* ===== Title Row ===== */}
            <div className="container">
                <div className="section-header">
                    <h2>UPCOMING EVENTS</h2>
                    <div className="divider"></div>
                </div>
            </div>

            {/* ===== Content Row ===== */}
            <div className="container event-row">
                <div className="event-card">
                    <h3>
                        Ugadi Sambhrama 2026 & 40th Anniversary Celebrations
                    </h3>

                    <div className="event-details">
                        <p>
                            📅 <strong>Date:</strong> Saturday, 28 March 2026 <br />
                            📍 <strong>Venue:</strong> Springvale Town Hall,
                            397–405 Springvale Road, Springvale, VIC 3171
                        </p>
                    </div>
                </div>
            </div>

            {/* ===== Button Row ===== */}
            <div className="container button-row">
                <a
                    href="/upcoming-events-2/"
                    className="event-button"
                >
                    Calendar Year - 2025
                </a>
            </div>

        </section>
    );
};

export default UpcomingEvents;
