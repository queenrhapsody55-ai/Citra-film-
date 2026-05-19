// Data film contoh
const daftarFilm = [
  {   id: 1,
    judul: "Perfect Crown",
    tahun: 2026,
    rating: 9.6,
    episode: "EPS 10",
    season: "S.1",
    poster: "https://tv4.nontondrama.my/perfect-crown-season-1-episode-1-2026"
  },
  {
    id: 2,
    judul: "The Boys",
    tahun: 2019,
    rating: 8.7,
    episode: "EPS 7",
    season: "S.5",
    poster: "https://tv4.nontondrama.my/boys-season-5-episode-1-2019"
  },
  {
    id: 3,
    judul: "Kitchen Soldier",
    tahun: 2026,
    rating: 7.2,
    episode: "EPS 2",
    season: "S.1",
    poster: "https://via.placeholder.com/300x450/1a1a1a/fff?text=Kitchen+Soldier"
  },
  {
    id: 4,
    judul: "Interstellar",
    tahun: 2014,
    rating: 9.0,
    episode: "Film",
    season: "",
    poster: "https://via.placeholder.com/300x450/1a1a1a/fff?text=Interstellar"
  }
];

// Fungsi buat nampilin film ke grid
function tampilkanFilm(data, targetId) {
  const container = document.getElementById(targetId);
  if (!container) return;
  
  container.innerHTML = "";

  data.forEach(film => {
    container.innerHTML += `
      <div class="kartu-film" onclick="bukaDetail(${film.id})">
        <div class="badge-rating">⭐ ${film.rating}</div>
        <div class="badge-ep">${film.episode}</div>
        <img src="${film.poster}" alt="${film.judul}" loading="lazy">
        <div class="info-film">
          <span class="tahun">${film.tahun} ${film.season}</span>
          <h3 class="judul">${film.judul}</h3>
        </div>
      </div>
    `;
  });
}

// Fungsi cari film
function cariFilm() {
  const keyword = document.getElementById("search").value.toLowerCase();
  const hasil = daftarFilm.filter(film => 
    film.judul.toLowerCase().includes(keyword)
  );
  tampilkanFilm(hasil, "film-unggulan");
}

// Fungsi buka detail - ganti sesuai kebutuhan
function bukaDetail(id) {
  const film = daftarFilm.find(f => f.id === id);
  alert(`Kamu klik: ${film.judul}\nTahun: ${film.tahun}\nRating: ${film.rating}`);
}

// Jalankan pas halaman selesai load
document.addEventListener("DOMContentLoaded", () => {
  tampilkanFilm(daftarFilm, "film-unggulan");
  tampilkanFilm(daftarFilm.slice(0, 4), "film-terbaru");
});