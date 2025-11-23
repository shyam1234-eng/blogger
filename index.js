import express from "express";
import bodyParser from "body-parser";
import ejs from "ejs";
import methodoverride from "method-override";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(methodoverride("_method"));
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

let blogSpots = [
  { id: 1, content: "This is a sample blog post." },
  { id: 2, content: "This is another sample blog post." },
];

app.get("/", (req, res) => {
  res.render("index.ejs", { blogSpots: blogSpots });
});

app.post("/submit", (req, res) => {
  const newBlog = {
    id: blogSpots.length + 1,
    content: req.body.blog,
  };
  blogSpots.push(newBlog);
  res.redirect("/");
});

app.put("/posts/:id", (req, res) => {
  const blogId = parseInt(req.params.id);
  const blog = blogSpots.find((b) => b.id === blogId);

  if (!blog) {
    return res.status(404).send("Post not found");
  }

  blog.content = req.body.blog;
  res.redirect("/");
});

app.patch("/posts/:id", (req, res) => {
  const blogId = parseInt(req.params.id);
  const blog = blogSpots.find((b) => b.id === blogId);

  if (!blog) {
    return res.status(404).send("Post not found");
  }

  if (req.body.blog?.trim()) {
    blog.content = req.body.blog.trim();
  }

  res.redirect("/");
});

app.delete("/posts/:id", (req, res) => {
  const blogId = parseInt(req.params.id);
  blogSpots = blogSpots.filter((b) => b.id !== blogId);
  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
