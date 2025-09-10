const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.static('public'));

const movies = [
  { id: 1, title: "10 Things I Hate About You", year: 1999, description: "A high-school boy, Cameron, cannot date Bianca until her anti-social older sister, Kat, has a boyfriend. So, Cameron pays a mysterious boy, Patrick, to charm Kat." },
  { id: 2, title: "How to Lose a Guy in 10 Days", year: 2003, description: "An advertising executive and ladies' man, to win a big campaign, bets that he can make a woman fall in love with him in 10 days." },
  { id: 3, title: "50 First Dates", year: 2004, description: "Henry Roth is a man afraid of commitment until he meets the beautiful Lucy. They hit it off and Henry think he's finally found the girl of his dreams until he discovered something about her." }
];

app.get("/api/movies", (req, res) => {
  res.json(movies);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Movies API running at http://localhost:${PORT}`);
});

