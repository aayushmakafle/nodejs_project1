
import express from "express"
import dotenv from "dotenv"
// import { initialRouteHandler, getAllUsersHandler, calculatee } from "./handlers.js"
import { CreateUser, DeleteUser, GetAllUsers, GetUserById, UpdateUser } from "./controller/user_handler.js"
import { pool } from "./database/db.js"

//loading .env
dotenv.config()
let app = express()

//middleware for body parser json body gets converted
app.use(express.json())

//getting port from env
let PORT = process.env.PORT

//creating route
app.get(
    "/",
    async(req, res) => {
      let result=await pool.query('SELECT * FROM users')
      console.log("All users:",result.rows)
      res.json({
        message:"successfully fetched all users",
        data:result.rows
      })
    })

//users route
app.get("/users", GetAllUsers)
app.get("/user/:id", GetUserById)
app.post("/users", CreateUser)
app.put("/user/:id", UpdateUser)
app.delete("/user/:id", DeleteUser)

//server creation
app.listen(PORT, () => {
    console.log(`server started at localhost:${PORT}`)
})