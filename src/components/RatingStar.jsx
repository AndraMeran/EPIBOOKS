import React from "react";
import './RatingStar.css';

function RatingStar({ rate, maxStars = 5 }) {
    return (
        <div className="star-rating">

            <span className="rating-number">{rate}/{maxStars}</span>

            {Array(maxStars).fill().map((_, i) => (
                <i
                    key={i}
                    className={`bi ${i < rate ? 'bi-star-fill' : 'bi-star'}`}
                ></i>
            ))}
        </div>
    );
}

export default RatingStar;
