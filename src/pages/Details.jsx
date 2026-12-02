
import { useState, useEffect, useContext } from "react";
import "./Details.css";
import Navbar from "../components/navbar";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { CartContext } from "../context/cartcontext";

function Details() {
    const { addToCart } = useContext(CartContext);

    const [details, setDetails] = useState(null);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();
    const { _id } = useParams();

    useEffect(() => {
        setLoading(true);

        axios
            .get(`https://backend-crud-one.vercel.app/product/${_id}`)
            .then((res) => {
                setDetails(res.data);
            })
            .catch((error) => {
                console.log(error);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [_id]);

    function handleBack() {
        navigate("/home");
    }

    function handleCart() {
        if (details) {
            addToCart(details);
            navigate("/cart");
        }
    }

    function handleBooking() {
        if (details) {
            addToCart(details);
            navigate("/cart");
        }
    }

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="details-status">Loading movie details...</div>
            </>
        );
    }

    if (!details) {
        return (
            <>
                <Navbar />
                <div className="details-status">
                    Movie details not found.
                    <button onClick={handleBack}>Back to Home</button>
                </div>
            </>
        );
    }

    return (
        <>
            <Navbar />

            <div className="details-page">

                <button
                    onClick={handleBack}
                    className="details-back"
                >
                    ← Back
                </button>

                <div className="details-card">

                    <div className="details-poster">
                        <img
                            className="details-image"
                            src={details.image}
                            alt={details.name}
                        />
                    </div>

                    <div className="details-content">

                        <span className="details-label">
                            MOVIE INFORMATION
                        </span>

                        <h1 className="details-title">
                            {details.name}
                        </h1>

                        <div className="details-line"></div>

                        <div className="details-info">
                            <p>
                                <strong>Release Date</strong>
                                <span>{details.releasedate || "Not available"}</span>
                            </p>

                            <p>
                                <strong>Budget</strong>
                                <span>{details.budget || "Not available"}</span>
                            </p>

                            <p>
                                <strong>Ticket Price</strong>
                                <span className="details-price">
                                    ₹{Number(details.ticketprice || 0)}
                                </span>
                            </p>
                        </div>

                        <div className="details-description">
                            <h3>About the Movie</h3>
                            <p>{details.description || "No description available."}</p>
                        </div>

                        <div className="details-actions">

                            <button
                                className="details-book"
                                onClick={handleBooking}
                            >
                                🎟 Booking Now
                            </button>

                            <button
                                className="details-cart"
                                onClick={handleCart}
                            >
                                🛒 Add to Cart
                            </button>

                        </div>

                    </div>

                </div>

            </div>
        </>
    );
}

export default Details;
