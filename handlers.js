let initialRouteHandler=(req,res)=>{
    res.send("my first rest api successfully created")
}
let getAllUsersHandler=(req,res)=>{
    console.log("/users called with get send")
    res.send("all users fetched")
}
let calculatee=(req,res)=>{
    let reqData=req.body
    let data={
        data:reqData
    }
    res.json(data)
}
export {initialRouteHandler,getAllUsersHandler,calculatee}