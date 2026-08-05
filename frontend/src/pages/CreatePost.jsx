import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import {ImCross} from 'react-icons/im'
import { useContext, useState } from 'react'
import { UserContext } from '../context/UserContext'
import { API_URL } from '../url'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const CreatePost = () => {
   
    const [title,setTitle]=useState("")
    const [desc,setDesc]=useState("")
    const [file,setFile]=useState(null)
    const {user}=useContext(UserContext)
    const [cat,setCat]=useState("Artifical Intelligance")
    const [cats,setCats]=useState([])
    const [error,setError]=useState("")
    const [loading,setLoading]=useState(false)

    const navigate=useNavigate()

    const deleteCategory=(i)=>{
       const updatedCats=[...cats]
       updatedCats.splice(i, 1)
       setCats(updatedCats)
    }

    const addCategory=()=>{
        if (!cat) return
        if (cats.includes(cat)) return
        setCats((prev)=>[...prev, cat])
    }

    const handleCreate=async (e)=>{
        e.preventDefault()
        setError("")
        setLoading(true)

        if (!user) {
          navigate("/login")
          return
        }

        const post={
          title,
          desc,
          username:user.username,
          userId:user._id,
          categories:cats
        }

        if(file){
          const data=new FormData()
          const filename=Date.now()+file.name
          data.append("img",filename)
          data.append("file",file)
          post.photo=filename
          try{
            await axios.post(`${API_URL}/api/upload`,data,{withCredentials:true})
          }
          catch(err){
            console.log(err)
            setError("Image upload failed. Please try again.")
            setLoading(false)
            return
          }
        }

        try{
          const res=await axios.post(`${API_URL}/api/posts/create`,post,{withCredentials:true})
          navigate("/posts/post/"+res.data._id)
        }
        catch(err){
          console.log(err)
          setError(err.response?.data?.message || err.response?.data || "Unable to create post. Please check your input and try again.")
        }
        finally{
          setLoading(false)
        }
    }



  return (
    <div>
      <Navbar />
      <main className='mx-auto max-w-4xl px-4 py-8 md:px-8'>
        <div className='rounded-3xl border border-gray-200 bg-white p-6 shadow-xl'>
          <h1 className='mb-6 text-center text-2xl font-bold'>Create a post</h1>
          <form onSubmit={handleCreate} className='space-y-6'>
            <div className='grid gap-4 sm:grid-cols-2'>
              <input
                value={title}
                onChange={(e)=>setTitle(e.target.value)}
                type='text'
                placeholder='Enter post title'
                className='w-full rounded-2xl border border-gray-300 px-4 py-3 outline-none focus:border-black'
                required
              />
              <input
                onChange={(e)=>setFile(e.target.files[0])}
                type='file'
                className='rounded-2xl border border-gray-300 px-4 py-3 text-sm'
              />
            </div>

            <div className='space-y-4'>
              <div className='flex flex-col gap-4 sm:flex-row sm:items-center'>
                <select
                  value={cat}
                  onChange={(e)=>setCat(e.target.value)}
                  className='flex-1 rounded-2xl border border-gray-300 px-4 py-3 outline-none focus:border-black'
                >
                  <option value='Artifical Intelligance'>Artifical Intelligance</option>
                  <option value='Big Data'>Big Data</option>
                  <option value='Block Chain'>Block Chain</option>
                  <option value='Bussiness Management'>Bussiness Management</option>
                  <option value='Cloud Computing'>Cloud Computing</option>
                  <option value='Database'>Database</option>
                  <option value='Cyber Security'>Cyber Security</option>
                  <option value='DevOps'>DevOps</option>
                  <option value='Web Development'>Web Development</option>
                  <option value='Mobile Development'>Mobile Development</option>
                  <option value='Operating System'>Operating System</option>
                  <option value='Enterprise'>Enterprise</option>
                </select>
                <button type='button' onClick={addCategory} className='rounded-2xl bg-black px-5 py-3 text-white transition hover:bg-gray-800'>
                  Add category
                </button>
              </div>
              <div className='flex flex-wrap gap-2'>
                {cats?.map((c, i) => (
                  <span key={i} className='inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-2 text-sm text-gray-700'>
                    {c}
                    <button type='button' onClick={()=>deleteCategory(i)} className='rounded-full bg-black px-2 text-white'>x</button>
                  </span>
                ))}
              </div>
            </div>

            <textarea
              value={desc}
              onChange={(e)=>setDesc(e.target.value)}
              rows={10}
              className='w-full rounded-3xl border border-gray-300 px-4 py-4 outline-none focus:border-black'
              placeholder='Enter post description'
              required
            />

            <div className='flex flex-col items-center gap-4 sm:flex-row sm:justify-between'>
              <button type='submit' className='w-full rounded-3xl bg-black px-6 py-3 text-white transition hover:bg-gray-800 sm:w-auto'>
                {loading ? 'Creating...' : 'Create'}
              </button>
              {error && <p className='text-sm text-red-500'>{error}</p>}
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default CreatePost