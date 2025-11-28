import express from 'express'
import path from 'path'
import {fileURLToPath} from 'url'
import posts from "./routes/posts.js"
import Logger from './middleware/logger.js'
import errorHandler from './middleware/error.js'
import notFound from './middleware/notFound.js'
import cors from 'cors';




const port=process.env.PORT || 8000


//get dir name
const __filename= fileURLToPath(import.meta.url)
const __dirname=path.dirname(__filename)

console.log(__filename)


const app = express();

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || origin.startsWith("http://localhost")) {
            return callback(null, true);
        }
        callback(new Error("Not allowed by CORS"));
    }
}));


app.use(express.json())
app.use(express.urlencoded({extended:false}))

app.use(Logger)


//setup static folder



//routes
app.use("/api/posts",posts)
app.use(notFound)

app.use(errorHandler)


app.listen(port,()=>console.log(`server is running on port ${port}`))


