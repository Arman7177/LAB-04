class Movie {
    constructor(id, title, year, genres = [], rating, watched = false) {
        this.id = id;
        this.title = title;
        this.year = year;
        this.genres = genres;
        this.rating = rating;
        this.watched = watched;
    }
}

class MovieLibrary {
    constructor() {
        this.movies = [];
    }

    addMovie(movie) {
        for (let i = 0; i < this.movies.length; ++i) {
            if (movie.id === this.movies[i].id) {
                console.log("Id already exists");
                return false;
            }
        }
        this.movies.push(movie);
        return true;
    }

    removeMovie(id) {
        for (let i = 0; i < this.movies.length; ++i) {
            if (id === this.movies[i].id) {
                this.movies.splice(i, 1);
                return true;
            }
        }
        console.log("Not found");
        return false;
    }

    findMovieByTitle(title) {
        for (let i = 0; i < this.movies.length; ++i) {
            if (title === this.movies[i].title) {
                return this.movies[i];
            }
        }
        return null;
    }

    getMoviesByGenre(genre) {
        const result = [];

        for (let i = 0; i < this.movies.length; ++i) {
            const movie = this.movies[i];

            const isInGenresArray =
                Array.isArray(movie.genres) && movie.genres.includes(genre);

            if (isInGenresArray) {
                result.push(movie);
            }
        }

        return result;
    }

    markAsWatched(id) {
        let found = false;
        for (let i = 0; i < this.movies.length; ++i) {
            if (id === this.movies[i].id) {
                this.movies[i].watched = true;
                found = true;
                break;
            }
        }
        return found;
    }

    updateRating(id, newRating) {
        if (newRating < 1 || newRating > 10) {
            throw new Error("From 1 to 10 range");
        }
        let found = false;
        for (let i = 0; i < this.movies.length; ++i) {
            if (id === this.movies[i].id) {
                this.movies[i].rating = newRating;
                found = true;
                break;
            }
        }
        return found;
    }

    getStatistics() {
        const totalMovies = this.movies.length;

        if (totalMovies === 0) {
            return {
                totalMovies: 0,
                watchedCount: 0,
                unwatchedCount: 0,
                averageRating: 0,
                oldestYear: null,
                newestYear: null
            };
        }

        let watchedCount = 0;
        let ratingSum = 0;

        let oldestYear = this.movies[0].year;
        let newestYear = this.movies[0].year;

        for (let i = 0; i < this.movies.length; ++i) {
            const movie = this.movies[i];

            ratingSum += movie.rating;

            if (movie.watched) {
                watchedCount++;
            }

            if (movie.year < oldestYear) {
                oldestYear = movie.year;
            }

            if (movie.year > newestYear) {
                newestYear = movie.year;
            }
        }

        const unwatchedCount = totalMovies - watchedCount;
        const averageRating = Number((ratingSum / totalMovies).toFixed(1));

        return {
            totalMovies,
            watchedCount,
            unwatchedCount,
            averageRating,
            oldestYear,
            newestYear
        };
    }

    search(filtersObject) {
        return this.movies.filter(movie => {

            if (filtersObject.watched !== undefined &&
                movie.watched !== filtersObject.watched) {
                return false;
            }

            if (filtersObject.rating !== undefined &&
                movie.rating < filtersObject.rating) {
                return false;
            }

            if (filtersObject.genre !== undefined) {
                if (!Array.isArray(movie.genres) ||
                    !movie.genres.includes(filtersObject.genre)) {
                    return false;
                }
            }

            if (filtersObject.year !== undefined &&
                movie.year !== filtersObject.year) {
                return false;
            }

            return true;
        });
    }

    getMoviesSortedByYear(order = 'asc') {
        const copy = [...this.movies];

        return order === 'asc'
            ? copy.sort((a, b) => a.year - b.year)
            : copy.sort((a, b) => b.year - a.year);
    }

    getTopRated(limit = this.movies.length) {
        const copy = [...this.movies].sort((a, b) => b.rating - a.rating);
        return copy.slice(0, limit);
    }
}

// ===== Data =====
let movies = [
    new Movie(1, 'Interstellar', 2014, ['science fiction', 'adventure', 'drama'], 8.7, true),
    new Movie(2, 'Django Unchained', 2012, ['western', 'drama', 'crime'], 8.4, true),
    new Movie(3, 'Pulp Fiction', 1994, ['crime', 'drama'], 8.9, true),
    new Movie(4, 'The Social Network', 2010, ['biography', 'drama'], 7.8, false),
    new Movie(5, 'Requiem for a Dream', 2000, ['drama', 'psychological'], 8.3, true)
];

const library = new MovieLibrary();

for (let i = 0; i < movies.length; ++i) {
    library.addMovie(movies[i]);
}

// ===== Examples =====

console.log("All statistics:", library.getStatistics());
/*
All statistics: {
  totalMovies: 5,
  watchedCount: 4,
  unwatchedCount: 1,
  averageRating: 8.4,
  oldestYear: 1994,
  newestYear: 2014
}
*/

console.log("Biography movies:", library.getMoviesByGenre("biography"));
/*
Biography movies: [
  Movie {
    id: 4,
    title: 'The Social Network',
    year: 2010,
    genres: [ 'biography', 'drama' ],
    rating: 7.8,
    watched: false
  }
]
*/

console.log("Find by title:", library.findMovieByTitle("Django Unchained"));
/*
Find by title: Movie {
  id: 2,
  title: 'Django Unchained',
  year: 2012,
  genres: [ 'western', 'drama', 'crime' ],
  rating: 8.4,
  watched: true
}
*/

library.markAsWatched(4);
library.updateRating(3, 8.5);
library.removeMovie(5);

console.log("Updated stats:", library.getStatistics());
/*
Updated stats: {
  totalMovies: 4,
  watchedCount: 4,
  unwatchedCount: 0,
  averageRating: 8.3,
  oldestYear: 1994,
  newestYear: 2014
}
*/

console.log(library.getMoviesSortedByYear());
/*
[
  Movie { id: 3, title: 'Pulp Fiction', year: 1994, ... },
  Movie { id: 4, title: 'The Social Network', year: 2010, ... },
  Movie { id: 2, title: 'Django Unchained', year: 2012, ... },
  Movie { id: 1, title: 'Interstellar', year: 2014, ... }
]
*/

console.log(library.getTopRated(3));
/*
[
  Movie { id: 3, title: 'Pulp Fiction', rating: 8.5, ... },
  Movie { id: 1, title: 'Interstellar', rating: 8.7, ... },
  Movie { id: 2, title: 'Django Unchained', rating: 8.4, ... }
]
*/

