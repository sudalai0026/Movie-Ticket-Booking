
import image from "../assets/image.png"
import {
  ShoppingCart,
  Search,
  House,
  LogIn,
  LogOut,
  Menu,
  X
} from "lucide-react"

import "./navbar.css"
import { Link, useNavigate } from "react-router-dom"
import { useContext, useState, useEffect } from "react"
import { CartContext } from "../context/cartcontext"

import { auth } from "../firebase"
import { onAuthStateChanged, signOut } from "firebase/auth"

export default function Navbar({ search, setSearch }) {

  const [menuopen, setMenuopen] = useState(false)
  const [user, setUser] = useState(null)

  const { cart } = useContext(CartContext)
  const navigate = useNavigate()

  const totalitems = cart.length

  // CHECK LOGIN STATUS
  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
    })

    return () => unsubscribe()

  }, [])

  // LOGOUT FUNCTION
  const handleLogout = async () => {

    try {
      await signOut(auth)
      setMenuopen(false)
      navigate("/")

    } catch (error) {
      console.log("Logout Error:", error.message)
    }

  }

  const closeMenu = () => {
    setMenuopen(false)
  }

  return (

    <header className="navbox">

      <nav className="nav">

        {/* LOGO */}

        <Link to="/home" className="brand" onClick={closeMenu}>

          <img src={image} className="age" alt="QuickTicket Logo" />

          <h1>
            <span className="quick">Quick</span>
            <span className="ticket">Ticket</span>
          </h1>

        </Link>


        {/* SEARCH */}

        <div className="search-box">

          <Search size={19} className="search-icon" />

          <input
            className="in"
            type="text"
            placeholder="Search movies..."
            value={search || ""}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search && (
            <button
              className="clear-search"
              onClick={() => setSearch("")}
              type="button"
            >
              <X size={16} />
            </button>
          )}

        </div>


        {/* DESKTOP NAV */}

        <div className="nav-actions">

          <Link to="/home" className="nav-link home-link">
            <House size={15} />
            Home
          </Link>

          {user ? (

            <button
              className="nav-link login-link logout-link"
              onClick={handleLogout}
            >
              <LogOut size={15} />
              Logout
            </button>

          ) : (

            <Link to="/" className="nav-link login-link">
              <LogIn size={15} />
              Login
            </Link>

          )}

          <Link to="/cart" className="cart-link">
            <ShoppingCart size={22} />

            <span className="cartcount">
              {totalitems}
            </span>
          </Link>

        </div>


        {/* MOBILE MENU BUTTON */}

        <button
          className="menu-toggle"
          onClick={() => setMenuopen(!menuopen)}
        >
          {menuopen ? <X size={25} /> : <Menu size={25} />}
        </button>


        {/* MOBILE MENU */}

        <div className={`mobile-menu ${menuopen ? "show" : ""}`}>

          <Link to="/home" onClick={closeMenu}>
            <House size={18} />
            Home
          </Link>

          {user ? (

            <button onClick={handleLogout}>
              <LogOut size={18} />
              Logout
            </button>

          ) : (

            <Link to="/" onClick={closeMenu}>
              <LogIn size={18} />
              Login
            </Link>

          )}

          <Link to="/cart" onClick={closeMenu}>
            <ShoppingCart size={18} />
            My Cart
            <span className="mobile-cart-count">{totalitems}</span>
          </Link>

        </div>

      </nav>

    </header>

  )
}
