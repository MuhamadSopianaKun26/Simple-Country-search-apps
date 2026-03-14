// ==========================================
// Pembuat : Muhamad Sopiana Argiansah
// Tanggal : 12 Juni 2026
//
// Country Search Application
// Mengambil data negara dari REST Countries API
// menggunakan JavaScript async/await dan fetch()
// ==========================================


// Mengambil elemen HTML dari DOM
const countryInput = document.getElementById("countryInput");
const searchBtn = document.getElementById("searchBtn");
const loadingDiv = document.getElementById("loading");
const resultDiv = document.getElementById("result");
const errorDiv = document.getElementById("error");


// ==========================================
// Fungsi untuk menampilkan data negara ke HTML
// ==========================================
function displayCountry(country) {

    // Mengambil data penting dari objek country
    const name = country.name.common;
    const flag = country.flags.png;

    // Jika capital tidak ada maka tampilkan teks default
    const capital = country.capital ? country.capital[0] : "Tidak tersedia";

    const population = country.population;
    const area = country.area;

    // Mengambil mata uang dari object currencies
    const currencies = Object.values(country.currencies)
        .map(currency => currency.name)
        .join(", ");

    // Mengambil bahasa
    const languages = Object.values(country.languages)
        .join(", ");

    // Mengambil zona waktu
    const timezones = country.timezones
        .join(", ");


    // Menampilkan data ke HTML menggunakan DOM Manipulation
    resultDiv.innerHTML = `
        <h2>${name}</h2>

        <img src="${flag}" width="200">

        <p><strong>Capital:</strong> ${capital}</p>
        <p><strong>Population:</strong> ${population}</p>
        <p><strong>Area:</strong> ${area} km²</p>
        <p><strong>Currency:</strong> ${currencies}</p>
        <p><strong>Languages:</strong> ${languages}</p>
        <p><strong>Timezone:</strong> ${timezones}</p>
    `;
}


// ==========================================
// Fungsi untuk mengambil data dari REST API
// ==========================================
async function getCountryData(countryName) {

    try {

        // Menghapus hasil sebelumnya
        errorDiv.textContent = "";
        resultDiv.innerHTML = "";

        // Menampilkan loading
        loadingDiv.textContent = "Loading...";

        // Mengambil data dari REST Countries API
        const response = await fetch(`https://restcountries.com/v3.1/name/${countryName}`);

        // Jika response gagal (404, dll)
        if (!response.ok) {
            throw new Error("Country not found");
        }

        // Mengubah response menjadi JSON
        const data = await response.json();

        // Menghapus loading
        loadingDiv.textContent = "";

        // Menampilkan data negara pertama
        displayCountry(data[0]);

    } 
    catch (error) {

        // Menghapus loading
        loadingDiv.textContent = "";

        // Menampilkan pesan error
        if (error.message === "Country not found") {
            errorDiv.textContent = "Negara tidak ditemukan";
        } 
        else {
            errorDiv.textContent = "Terjadi kesalahan saat mengambil data";
        }

    }

}


// ==========================================
// Fungsi ketika user mencari negara
// ==========================================
function searchCountry() {

    // Mengambil nilai input user
    const countryName = countryInput.value.trim();

    // Validasi input kosong
    if (countryName === "") {
        alert("Silakan masukkan nama negara");
        return;
    }

    // Memanggil fungsi untuk mengambil data dari API
    getCountryData(countryName);

}


// ==========================================
// Event Handling
// ==========================================

// Event ketika tombol "Cari" diklik
searchBtn.addEventListener("click", searchCountry);


// Event ketika user menekan tombol Enter
countryInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        searchCountry();
    }

});