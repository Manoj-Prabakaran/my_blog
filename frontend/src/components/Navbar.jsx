import { Link, useLocation, useNavigate } from "react-router-dom"
import { BsSearch } from 'react-icons/bs'
import { FaBars } from 'react-icons/fa'
import { useContext, useState } from "react"
import Menu from "./Menu"
import { UserContext } from "../context/UserContext"

const Navbar = () => {
  const [prompt, setPrompt] = useState("")
  const [menu, setMenu] = useState(false)
  const navigate = useNavigate()
  const path = useLocation().pathname
  const { user } = useContext(UserContext)

  const showMenu = () => {
    setMenu(!menu)
  }

  const handleSearch = () => {
    const query = prompt.trim()
    if (query) {
      navigate(`?search=${encodeURIComponent(query)}`)
    } else {
      navigate("/")
    }
  }

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 bg-black px-4 py-4 text-white md:px-[200px]">
      <Link to="/" className="text-lg font-extrabold md:text-xl">Blogosphere</Link>

      {path === "/" && (
        <div className="flex w-full max-w-xl items-center overflow-hidden rounded-full border border-gray-300 bg-white text-black sm:w-auto">
          <input
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="flex-1 min-w-0 bg-transparent px-4 py-2 text-sm text-black outline-none placeholder:text-gray-500"
            placeholder="Search posts"
            type="text"
          />
          <button onClick={handleSearch} className="rounded-full bg-black px-4 py-2 text-white transition hover:bg-gray-900">
            <BsSearch />
          </button>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-4">
        {user ? <Link to="/write" className="hover:text-gray-300">Write</Link> : <Link to="/login" className="hover:text-gray-300">Login</Link>}
        {user ? (
          <div className="relative">
            <button onClick={showMenu} className="hover:text-gray-300"><FaBars /></button>
            {menu && <Menu />}
          </div>
        ) : (
          <Link to="/register" className="hover:text-gray-300">Register</Link>
        )}
      </div>
    </header>
  )
}

export default Navbar