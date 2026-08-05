import { useContext, useEffect, useState } from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import axios from "axios";
import { API_URL } from "../url";
import { UserContext } from "../context/UserContext";
import { useNavigate, useParams } from "react-router-dom";

const Profile = () => {
  const param = useParams().id;
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [updated, setUpdated] = useState(false);

  const fetchProfile = async () => {
    try {
      const res = await axios.get(API_URL + "/api/users/" + param);
      setUsername(res.data.username);
      setEmail(res.data.email);
      setPassword(res.data.password);
    } catch (err) {
      console.log(err);
    }
  };

  const handleUserUpdate = async () => {
    setUpdated(false);

    try {
      const response = await fetch(`${API_URL}/api/users/${param}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ username, email, password }),
      });

      console.log(response.data);
      setUpdated(true);
    } catch (error) {
      console.log(error);
      setUpdated(false);
    }
  };

  const handleUserDelete = async () => {
    try {
      const res = await axios.delete(`${API_URL}/api/users/${param}`, {
        withCredentials: true,
      });
      if (param === user?._id) {
        setUser(null);
      }
      navigate("/");
      console.log(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [param]);

  return (
    <div>
      <Navbar />
      <main className="mx-auto max-w-screen-lg px-4 py-8 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="rounded-3xl border border-gray-200 bg-white p-8 shadow-xl">
            <div className="mb-6">
              <h1 className="text-3xl font-bold">User Profile</h1>
              <p className="mt-2 text-sm text-gray-500">View or update your profile information.</p>
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-semibold text-gray-700">Username</label>
              <input
                onChange={(e) => setUsername(e.target.value)}
                value={username}
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none focus:border-black"
                placeholder="Your username"
                type="text"
              />
            </div>

            <div className="space-y-4 mt-4">
              <label className="block text-sm font-semibold text-gray-700">Email</label>
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none focus:border-black"
                placeholder="Your email"
                type="email"
              />
            </div>

            <div className="space-y-4 mt-4">
              <label className="block text-sm font-semibold text-gray-700">Password</label>
              <input
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none focus:border-black"
                placeholder="Your password"
                type="password"
              />
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button
                onClick={handleUserUpdate}
                className="w-full rounded-2xl bg-black px-6 py-3 text-white transition hover:bg-gray-800 sm:w-auto"
              >
                Update
              </button>
              <button
                onClick={handleUserDelete}
                className="w-full rounded-2xl border border-gray-300 bg-white px-6 py-3 text-black transition hover:bg-gray-100 sm:w-auto"
              >
                Delete Account
              </button>
            </div>

            {updated && (
              <p className="mt-4 text-sm text-green-600">Profile updated successfully!</p>
            )}
          </section>

          <aside className="rounded-3xl border border-gray-200 bg-white p-8 shadow-xl">
            <h2 className="text-2xl font-bold">About</h2>
            <p className="mt-3 text-sm text-gray-500">
              {param === user?._id
                ? "Your account details are shown here. Update your username, email, or password at any time."
                : "Viewing public profile data. You can only update or delete your own account."}
            </p>
            <div className="mt-6 space-y-3 text-sm text-gray-700">
              <p><span className="font-semibold">Username:</span> {username || "-"}</p>
              <p><span className="font-semibold">Email:</span> {email || "-"}</p>
              <p><span className="font-semibold">Profile owner:</span> {param === user?._id ? "You" : "Public"}</p>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Profile;