import { Link, useLocation } from "react-router-dom"
import Footer from "../components/Footer"
import Navbar from "../components/Navbar"
import { useContext, useEffect, useState } from "react"
import { UserContext } from "../context/UserContext"
import axios from "axios"
import { API_URL } from "../url"
import HomePosts from "../components/HomePosts"
import Loader from "../components/Loader"


const MyBlogs = () => {
    const {search}=useLocation()
  // console.log(search)
  const [posts,setPosts]=useState([])
  const [noResults,setNoResults]=useState(false)
  const [loader,setLoader]=useState(false)
  const {user}=useContext(UserContext)
  // console.log(user)

  const fetchPosts=async()=>{
    setLoader(true)
    try{
      const res=await axios.get(API_URL+"/api/posts/user/"+user._id)
      // console.log(res.data)
      setPosts(res.data)
      if(res.data.length===0){
        setNoResults(true)
      }
      else{
        setNoResults(false)
      }
      setLoader(false)
      
    }
    catch(err){
      console.log(err)
      setLoader(true)
    }
  }

  useEffect(()=>{
    fetchPosts()

  },[search])

  return (
    <div>
      <Navbar />
      <main className="mx-auto max-w-screen-2xl px-4 py-8 md:px-8">
        <div className="mb-8 flex flex-col gap-3">
          <h1 className="text-3xl font-bold">My Blogs</h1>
          <p className="max-w-2xl text-sm text-gray-500">Manage and review the posts you created. Click any card to view the full post.</p>
        </div>

        {loader ? (
          <div className="h-[40vh] flex items-center justify-center"><Loader /></div>
        ) : noResults ? (
          <h3 className="text-center font-bold mt-16">No posts available</h3>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {posts.map((post) => (
              <Link key={post._id} to={user ? `/posts/post/${post._id}` : "/login"}>
                <HomePosts post={post} />
              </Link>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}

export default MyBlogs