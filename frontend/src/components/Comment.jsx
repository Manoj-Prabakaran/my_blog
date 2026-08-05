import axios from "axios"
import { MdDelete } from "react-icons/md"
import { API_URL } from "../url"
import { useContext } from "react"
import { UserContext } from "../context/UserContext"

const Comment = ({ c, post }) => {
  const { user } = useContext(UserContext)

  const deleteComment = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/comments/${id}`, { withCredentials: true })
      window.location.reload(true)
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div className="w-full max-w-4xl rounded-3xl bg-gray-100 p-4 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-semibold text-gray-800">@{c.author}</h3>
          <p className="text-xs text-gray-500">{new Date(c.updatedAt).toLocaleDateString()}</p>
        </div>
        {user?._id === c?.userId && (
          <button
            onClick={() => deleteComment(c._id)}
            className="rounded-full bg-black px-3 py-2 text-white transition hover:bg-gray-700"
          >
            <MdDelete />
          </button>
        )}
      </div>
      <p className="mt-3 text-gray-700">{c.comment}</p>
    </div>
  )
}

export default Comment