import { useNavigate, useParams } from "react-router-dom"
import Comment from "../components/Comment"
import Footer from "../components/Footer"
import Navbar from "../components/Navbar"
import { BiEdit } from 'react-icons/bi'
import { MdDelete } from 'react-icons/md'
import axios from "axios"
import { IF, API_URL } from "../url"
import { useContext, useEffect, useState } from "react"
import { UserContext } from "../context/UserContext"
import Loader from "../components/Loader"

const PostDetails = () => {
  const postId = useParams().id
  const [post, setPost] = useState({})
  const { user } = useContext(UserContext)
  const [comments, setComments] = useState([])
  const [comment, setComment] = useState("")
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/posts/${postId}`)
        setPost(res.data)
      } catch (err) {
        console.log(err)
      }
    }
    fetchPost()
  }, [postId])

  useEffect(() => {
    const fetchPostComments = async () => {
      setLoading(true)
      try {
        const res = await axios.get(`${API_URL}/api/comments/post/${postId}`)
        setComments(res.data)
      } catch (err) {
        console.log(err)
      } finally {
        setLoading(false)
      }
    }
    fetchPostComments()
  }, [postId])

  const handleDeletePost = async () => {
    try {
      await axios.delete(`${API_URL}/api/posts/${postId}`, { withCredentials: true })
      navigate("/")
    } catch (err) {
      console.log(err)
    }
  }

  const postComment = async (e) => {
    e.preventDefault()
    if (!comment.trim()) return
    try {
      await axios.post(
        `${API_URL}/api/comments/create`,
        { comment: comment.trim(), author: user.username, postId, userId: user._id },
        { withCredentials: true }
      )
      setComment("")
      const res = await axios.get(`${API_URL}/api/comments/post/${postId}`)
      setComments(res.data)
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div>
      <Navbar />
      {loading && !post.title ? (
        <div className="h-[80vh] flex items-center justify-center w-full">
          <Loader />
        </div>
      ) : (
        <main className="mx-auto max-w-screen-xl px-4 py-8 md:px-8">
          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-xl">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <h1 className="text-3xl font-bold text-black">{post.title}</h1>
                <div className="mt-3 flex flex-wrap gap-3 text-sm text-gray-500">
                  <span>By <span className="font-semibold text-gray-900">{post.username}</span></span>
                  <span>{post.updatedAt ? new Date(post.updatedAt).toLocaleDateString() : ""}</span>
                </div>
              </div>
              {user?._id === post?.userId && (
                <div className="flex gap-3">
                  <button onClick={() => navigate(`/edit/${postId}`)} className="rounded-2xl border border-gray-300 px-4 py-2 hover:border-black">
                    <BiEdit />
                  </button>
                  <button onClick={handleDeletePost} className="rounded-2xl bg-black px-4 py-2 text-white hover:bg-gray-800">
                    <MdDelete />
                  </button>
                </div>
              )}
            </div>

            <div className="mt-8 overflow-hidden rounded-3xl bg-gray-100">
              <img src={IF + post.photo} className="h-72 w-full object-cover sm:h-[420px]" alt={post.title} />
            </div>

            <div className="mt-8 prose max-w-none text-gray-700">
              <p>{post.desc}</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2 text-sm text-gray-700">
              <span className="font-semibold">Categories:</span>
              {post.categories?.map((c, i) => (
                <span key={i} className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">
                  {c}
                </span>
              ))}
            </div>

            <section className="mt-10 space-y-6">
              <div>
                <h2 className="text-xl font-semibold">Comments</h2>
                {comments.length === 0 ? (
                  <p className="mt-3 text-gray-500">No comments yet.</p>
                ) : (
                  <div className="space-y-4 mt-4">
                    {comments.map((c) => (
                      <Comment key={c._id} c={c} post={post} />
                    ))}
                  </div>
                )}
              </div>

              <form onSubmit={postComment} className="flex flex-col gap-4 rounded-3xl border border-gray-200 bg-gray-50 p-4 md:flex-row md:items-center">
                <input
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  type="text"
                  placeholder="Write a comment"
                  className="w-full rounded-2xl border border-gray-300 px-4 py-3 outline-none focus:border-black"
                />
                <button type="submit" className="w-full rounded-2xl bg-black px-6 py-3 text-white transition hover:bg-gray-800 md:w-auto">
                  Add Comment
                </button>
              </form>
            </section>
          </div>
        </main>
      )}
      <Footer />
    </div>
  )
}

export default PostDetails