function Hero() {
    return (
        <section className="support-hero d-flex justify-content-center align-items-center">
            <div className="support-box text-center">
                <h4 className="mb-3">Support Portal</h4>
                <p className="mb-4">
                    Search for an answer or browse help topics<br />
                    <strong>to create a ticket</strong>
                </p>
                <input
                    className="form-control mb-4 search-input"
                    placeholder="Eg. how do I activate F&O, why is my order getting rejected"
                />
                <div className="mb-4">
                    <a href="#">Track account opening</a>
                    <a href="#" className="ms-3">Track segment activation</a>
                    <a href="#" className="ms-3">Intraday margins</a>
                    <a href="#" className="ms-3">Kite user manual</a>
                </div>
                <div className="text-start mt-4">
                    <h5>Featured</h5>
                    <ol className="featured-list">
                        <li>
                            <a href="#">Current Takeovers and Delisting - January 2024</a>
                        </li>
                        <li>
                            <a href="#">Latest Intraday leverages - MIS & CO</a>
                        </li>
                    </ol>
                </div>
                <div className="mt-3">
                    <a href="#"><strong>Track Tickets</strong></a>
                </div>
            </div>
        </section>
    );
}

export default Hero;
