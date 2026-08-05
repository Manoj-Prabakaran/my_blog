import axios from "axios"
import { API_URL } from "../url"
import Footer from "../components/Footer"
import HomePosts from "../components/HomePosts"
import Navbar from "../components/Navbar"
import { useContext, useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import Loader from '../components/Loader'
import { UserContext } from "../context/UserContext"
 
const Home = () => {
  const { search } = useLocation()
  const [posts, setPosts] = useState([])
  const [noResults, setNoResults] = useState(false)
  const [loading, setLoading] = useState(false)
  const { user } = useContext(UserContext)
  const [categories, setCategories] = useState([])
  const [filterData, setFilterData] = useState([])
  const [activeCategory, setActiveCategory] = useState("")

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true)
      try {
        const searchParam = new URLSearchParams(search).get("search") || ""
        const url = searchParam ? `${API_URL}/api/posts?search=${encodeURIComponent(searchParam)}` : `${API_URL}/api/posts`
        const res = await axios.get(url)
        setPosts(res.data)
        setFilterData(res.data)

        const dataArray = Array.isArray(res.data) ? res.data : []
        const uniqueCats = Array.from(
          new Set(
            dataArray.flatMap((item) => item.categories || []).filter((c) => c?.length > 0)
          )
        )
        setCategories(uniqueCats)
        setNoResults(res.data.length === 0)
      } catch (err) {
        console.log(err)
        setNoResults(true)
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [search])

  const filterDataByCategory = (category) => {
    setActiveCategory(category)
    if (!category) {
      setFilterData(posts)
      return
    }

    setFilterData(posts.filter((post) => post?.categories?.includes(category)))
  }

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-screen-2xl px-4 pb-12 md:px-8">
        <section className="mb-6 mt-6">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => filterDataByCategory("")}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${activeCategory === "" ? "border-black bg-black text-white" : "border-gray-300 bg-white text-gray-700 hover:border-black hover:bg-black hover:text-white"}`}
            >
              All Posts
            </button>
            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() => filterDataByCategory(category)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${activeCategory === category ? "border-black bg-black text-white" : "border-gray-300 bg-white text-gray-700 hover:border-black hover:bg-black hover:text-white"}`}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        {loading ? (
          <div className="flex min-h-[60vh] items-center justify-center">
            <Loader />
          </div>
        ) : noResults ? (
          <h3 className="text-center text-xl font-semibold">No posts available</h3>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filterData.map((post) => (
              <Link key={post._id} to={user ? `/posts/post/${post._id}` : "/login"}>
                <HomePosts post={post} />
              </Link>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}

export default Home