<template>
  <div>
    <div class="home-container" v-if="!showMovies">
      <h1>step into the reel world</h1>
      <p class="tagline">UNCOVER MOVIES YOU’LL WANT TO WATCH AGAIN AND AGAIN.</p>
      <button @click="loadMovies">View Movies</button>
    </div>

    <div v-else class="home-container">
      <h1>Movie List</h1>
      <ul>
        <li v-for="movie in movies" :key="movie.id">
          <h2>{{ movie.title }} ({{ movie.year }})</h2>
          <p>{{ movie.description }}</p>
        </li>
      </ul>
      <button @click="goBack">Go Back</button>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      movies: [],
      showMovies: false
    }
  },
  methods: {
    loadMovies() {
      fetch("http://localhost:3000/api/movies")
        .then(res => res.json())
        .then(data => {
          this.movies = data
          this.showMovies = true
        })
        .catch(err => console.error("Error fetching movies:", err))
    },
    goBack() {
      this.showMovies = false
    }
  }
}
</script>
