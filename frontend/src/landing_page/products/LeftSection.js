import React from "react";

function LeftSection({
    imageURL,
    productName,
    productDesription,
    tryDemo,
    learnMore,
    googlePlay,
    appStore,
}) {
    return (
        <div className="container mt-5">
            <div className="row">
                <div className="col-6">
                    <img src={imageURL} />
                </div>
                <div className="col-6 p-5 mt-5">
                    <h1>{productName}</h1>
                    <p>{productDesription}</p>
                    <div>
                        <a href="" style={{ textDecoration: "none" }}>Try Demo</a>
                        <a href="" style={{ marginLeft: "50px", textDecoration: "none" }}>
                            Learn More
                        </a>
                    </div>
                    <div className="mt-3">
                        <a target="_blank" href="https://play.google.com/store/apps/details?id=com.zerodha.kite3">
                            <img src="media/images/googlePlayBadge.svg" />
                        </a>
                        <a target="_blank" href="https://apps.apple.com/in/app/kite-zerodha/id1449453802">
                            <img src="media/images/appstoreBadge.svg" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LeftSection;