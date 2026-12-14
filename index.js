import express from "express"
import bodyParser from "body-parser";

const app = express();
const port = 3000
var post = []
let id = 1

app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended:true}));
app.set("view engine","ejs");

function logger(req,res,next){
    console.log(`${req.method} ${req.url}`)
    next();
}

app.use(logger);

app.get("/",(req,res) => {
    res.render("index.ejs",{posts:post});
});

app.get("/create",(req,res) => {
    res.render("create.ejs");
});


app.post("/submit",(req,res) => {
    const title = req.body.title
    const author = req.body.author
    const image = req.body.image
    const content = req.body.content
    const date = new Date();
    const today = date.toLocaleDateString("en-IN");

    const newPost = {
        id : id,
        title:title,
        author:author,
        image:image,
        content:content,
        date:today
    };
    post.push(newPost);
    id++;
    res.redirect("/");


});

app.post("/delete",(req,res) =>{

    console.log(req.body.url);
    let userId = Number(req.body.id);
    
    const index = post.findIndex(item => item.id === userId);

    if (index !== -1){
        post.splice(index,1)
    }

    res.redirect("/");
});


app.get("/edit/:id",(req,res) =>{
    const postId = Number(req.params.id);
    const result = post.find(item => item.id === postId);
    if (result){
        res.render("edit.ejs",{selectedPost:result});
    }else{
        return res.send(404)
    }
    
});

app.post("/update",(req,res) =>{
    const updatedPostId = Number(req.body.id);
    const result = post.find(item => item.id === updatedPostId);
    if (result){
        result.title = req.body.title
        result.author = req.body.author
        result.image = req.body.image
        result.content = req.body.content
        res.redirect("/");
    }else{
        return res.send(404)
    }
    

});


app.get("/post/:id",(req,res) => {
    const postId = Number(req.params.id);

    const result = post.find(item => item.id === postId);

    if (result){
        res.render("post",{selectedPost:result});
    }else{
         res.send(404);
    }

    res.render("post.ejs")
});

app.listen(port,() => {
    console.log(`The server is running on ${port}`);
});