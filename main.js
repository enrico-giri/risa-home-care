  const daftarKata = ["Melayani", "Berpengalaman", "Profesional", "Efisien"];
  const elemenTeks = document.getElementById("kata-dinamis");
  let indeks = 0;

  setInterval(() => {
    // hilang
    elemenTeks.classList.add("sembunyi");

    // delay 250ms + (+1 kata length/array)
    setTimeout(() => {
      indeks = (indeks + 1) % daftarKata.length;
      elemenTeks.textContent = daftarKata[indeks];
      elemenTeks.classList.remove("sembunyi");
    }, 250);

  }, 1400); // display delay 1800ms