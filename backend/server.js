const express=require('express')
const app=express()
const mongoose=require('mongoose')
const dotenv=require('dotenv')
const cors=require('cors')
const multer=require('multer')
const path=require("path")
const cookieParser=require('cookie-parser')
const authRoute=require('./routes/auth')
const userRoute=require('./routes/users')
const postRoute=require('./routes/posts')
const commentRoute=require('./routes/comments')

dotenv.config()

const allowedOrigins = [
  'http://localhost:5173',
  'https://my-blogosphere.netlify.app',
]

const corsOptions = {
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      return callback(null, true)
    }
    return callback(new Error('CORS policy does not allow access from this origin.'), false)
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
}

app.use(cors(corsOptions))

//database
const connectDB=async()=>{
    try{
        if(!process.env.MONGODB_URL){
            throw new Error('MONGODB_URL is not defined')
        }
        await mongoose.connect(process.env.MONGODB_URL, {
          useNewUrlParser: true,
          useUnifiedTopology: true,
        })
        console.log("database is connected successfully!")
    }
    catch(err){
        console.error("Database connection failed:", err)
        process.exit(1)
    }
}


//middlewares
app.use(express.json())
app.use("/images",express.static(path.join(__dirname,"/images")))
// const corsOptions = {
//     origin: '*',
//     methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
//     credentials: true,
//     optionsSuccessStatus: 204,
//   };
  
//   app.use(cors(corsOptions));
// app.use(cors({origin:"http://localhost:3000",credentials:true}))
// app.options("/api/users", cors({
//     methods: ["GET", "PUT", "POST", "DELETE"], // Add other allowed methods as needed
//   }));
// app.options("/api/auth", cors({
//     methods: ["GET", "PUT", "POST", "DELETE"], // Add other allowed methods as needed
//   }));
// app.options("/api/posts", cors({
//     methods: ["GET", "PUT", "POST", "DELETE"], // Add other allowed methods as needed
//   }));
// app.options("/api/comments", cors({
//     methods: ["GET", "PUT", "POST", "DELETE"], // Add other allowed methods as needed
//   }));
app.use(cookieParser())

app.get('/', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Backend is running' })
})

app.use("/api/auth",authRoute)
app.use("/api/users",userRoute)
app.use("/api/posts",postRoute)
app.use("/api/comments",commentRoute)

//image upload
const storage=multer.diskStorage({
    destination:(req,file,fn)=>{
        fn(null,"images")
    },
    filename:(req,file,fn)=>{
        fn(null,req.body.img)
        // fn(null,"image1.jpg")
    }
})

const upload=multer({storage:storage})
app.post("/api/upload",upload.single("file"),(req,res)=>{
    // console.log(req.body)
    res.status(200).json("Image has been uploaded successfully!")
})


app.listen(process.env.PORT,()=>{
    connectDB()
    console.log("app is running on port "+process.env.PORT)
})