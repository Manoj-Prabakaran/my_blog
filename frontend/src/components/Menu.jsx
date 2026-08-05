import { useContext } from "react"
import { UserContext } from "../context/UserContext"
import axios from "axios"
import { API_URL } from "../url"
import { Link, useNavigate } from "react-router-dom"

const Menu = () => {
  const { user, setUser } = useContext(UserContext)
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await axios.get(API_URL + "/api/auth/logout", { withCredentials: true })
      setUser(null)
      navigate("/login")
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div className="absolute right-0 top-14 z-20 w-56 rounded-3xl bg-black p-4 text-sm shadow-2xl">
      {!user && (
        <Link className="block rounded-2xl px-3 py-2 text-white transition hover:bg-gray-800" to="/login">
          Login
        </Link>
      )}
      {!user && (
        <Link className="block rounded-2xl px-3 py-2 text-white transition hover:bg-gray-800" to="/register">
          Register
        </Link>
      )}
      {user && (
        <Link className="block rounded-2xl px-3 py-2 text-white transition hover:bg-gray-800" to={`/profile/${user._id}`}>
          Profile
        </Link>
      )}
      {user && (
        <Link className="block rounded-2xl px-3 py-2 text-white transition hover:bg-gray-800" to="/write">
          Write
        </Link>
      )}
      {user && (
        <Link className="block rounded-2xl px-3 py-2 text-white transition hover:bg-gray-800" to={`/myblogs/${user._id}`}>
          My blogs
        </Link>
      )}
      {user && (
        <button
          onClick={handleLogout}
          className="mt-3 w-full rounded-2xl bg-white px-3 py-2 text-black transition hover:bg-gray-200"
        >
          Logout
        </button>
      )}
    </div>
  )
}

export default Menu