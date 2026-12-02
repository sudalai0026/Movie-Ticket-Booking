import "./Cart.css";
import { useContext, useState } from "react";
import { CartContext } from "../context/cartcontext";
import Navbar from "../components/navbar";
import { useNavigate } from "react-router-dom";

function Cart() {
    const { cart, updateQuantity, clearCart } =
        useContext(CartContext);

    const navigate = useNavigate();

    const [booking, setBooking] = useState(null);

    const totalTickets = cart.reduce(
        (total, movie) => total + movie.quantity,
        0
    );

    const grandTotal = cart.reduce(
        (total, movie) =>
            total + Number(movie.ticketprice || 0) * movie.quantity,
        0
    );

    function confirmBooking() {
        if (cart.length === 0) return;

        const bookingDetails = {
            id: "QT" + Date.now().toString().slice(-8),
            movies: [...cart],
            totalTickets,
            totalAmount: grandTotal,
            date: new Date().toLocaleString()
        };

        setBooking(bookingDetails);
        clearCart();
    }

    function Back() {
        navigate(-1);
    }

    return (
        <>
            <Navbar />

            <div className="cart-page">

                {!booking ? (
                    <>
                        <div className="cart-heading">
                            <button
                                onClick={Back}
                                className="add-bck"
                            >
                                ← Back
                            </button>

                           
                           
                        </div>

                        {cart.length === 0 ? (
                            <div className="empty-cart-box">
                                <div className="empty-icon">🎬</div>
                                <h2>Your Cart is Empty</h2>
                                <p>
                                    Choose your favourite movies and
                                    book your tickets!
                                </p>

                                <button
                                    className="home-btn"
                                    onClick={() => navigate("/home")}
                                >
                                    Explore Movies
                                </button>
                            </div>
                        ) : (
                            <div className="cart-layout">

                                <div className="cart-movies">
                                    {cart.map((movie) => (
                                        <div
                                            className="movie-cart-card"
                                            key={movie._id}
                                        >
                                            <img
                                                className="photo"
                                                src={movie.image}
                                                alt={movie.name}
                                            />

                                            <div className="movie-info">
                                                <h2>{movie.name}</h2>

                                                <p>
                                                    <span>Ticket Price</span>
                                                    ₹{Number(movie.ticketprice || 0)}
                                                </p>

                                                <p>
                                                    <span>Quantity</span>
                                                    {movie.quantity}
                                                </p>

                                                <h3>
                                                    ₹{Number(movie.ticketprice || 0) * movie.quantity}
                                                </h3>
                                            </div>

                                            <div className="quantity-control">
                                                <span>Tickets</span>

                                                <div className="quantity-buttons">
                                                    <button
                                                        onClick={() =>
                                                            updateQuantity(movie._id, -1)
                                                        }
                                                        aria-label="Decrease quantity"
                                                    >
                                                        −
                                                    </button>

                                                    <strong>
                                                        {movie.quantity}
                                                    </strong>

                                                    <button
                                                        onClick={() =>
                                                            updateQuantity(movie._id, 1)
                                                        }
                                                        aria-label="Increase quantity"
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="booking-summary">
                                    <h2>Booking Summary</h2>

                                    <div className="summary-row">
                                        <span>Selected Movies</span>
                                        <strong>{cart.length}</strong>
                                    </div>

                                    <div className="summary-row">
                                        <span>Total Tickets</span>
                                        <strong>{totalTickets}</strong>
                                    </div>

                                    <div className="summary-row">
                                        <span>Ticket Amount</span>
                                        <strong>₹{grandTotal}</strong>
                                    </div>

                                    <div className="summary-divider"></div>

                                    <div className="total-row">
                                        <span>Grand Total</span>
                                        <strong>₹{grandTotal}</strong>
                                    </div>

                                    <button
                                        className="book-btn"
                                        onClick={confirmBooking}
                                    >
                                        Confirm Booking →
                                    </button>

                                    <p className="secure-text">
                                        🎟️ Review your tickets before confirming
                                    </p>
                                </div>

                            </div>
                        )}
                    </>
                ) : (
                    <div className="success-container">

                        <div className="success-check">
                            ✓
                        </div>

                        <h1>Booking Successful!</h1>

                        <p className="success-message">
                            Your movie tickets have been booked successfully.
                        </p>

                        <div className="ticket-details">

                            <h2>Booking Details</h2>

                            <div className="summary-row">
                                <span>Booking ID</span>
                                <strong>{booking.id}</strong>
                            </div>

                            <div className="summary-row">
                                <span>Total Movies</span>
                                <strong>{booking.movies.length}</strong>
                            </div>

                            <div className="summary-row">
                                <span>Total Tickets</span>
                                <strong>{booking.totalTickets}</strong>
                            </div>

                            <div className="summary-row">
                                <span>Booking Date</span>
                                <strong>{booking.date}</strong>
                            </div>

                            <div className="summary-divider"></div>

                            {booking.movies.map((movie) => (
                                <div
                                    className="success-movie"
                                    key={movie._id}
                                >
                                    <span>
                                        {movie.name} × {movie.quantity}
                                    </span>

                                    <strong>
                                        ₹{Number(movie.ticketprice || 0) * movie.quantity}
                                    </strong>
                                </div>
                            ))}

                            <div className="total-row">
                                <span>Total Paid</span>
                                <strong>₹{booking.totalAmount}</strong>
                            </div>

                        </div>

                        <button
                            className="home-btn"
                            onClick={() => navigate("/home")}
                        >
                            ← Back to Home
                        </button>

                    </div>
                )}

            </div>
        </>
    );
}

export default Cart;