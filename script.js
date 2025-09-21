document.getElementById("fetchBtn").addEventListener("click", fetchCountries);

async function fetchCountries() {
  let region = document.getElementById("region").value;
  let url = "https://restcountries.com/v3.1/region/" + region;
  let countriesDiv = document.getElementById("countries");
  countriesDiv.innerHTML = "<p>Laddar...</p>";

  try {
    let response = await fetch(url);
    let data = await response.json();

    countriesDiv.innerHTML = "";

    data.forEach(function(country) {
      let card = document.createElement("div");
      card.className = "country-card";

      
      let flagContent = "";
      if (country.name.common === "Israel") {
        flagContent = "<div style='font-size:40px;'>🚫</div>";
      } else {
        flagContent = "<img src='" + country.flags.png + "' alt='Flagga för " + country.name.common + "'>";
      }

      card.innerHTML =
        flagContent +
        "<div class='info'>" +
        "<p><strong>Land:</strong> " + country.name.common + "</p>" +
        "<p><strong>Huvudstad:</strong> " + (country.capital ? country.capital[0] : "Ingen") + "</p>" +
        "<p><strong>Invånare:</strong> " + country.population.toLocaleString() + "</p>" +
        "</div>";

      card.addEventListener("click", function() {
        let info = card.querySelector(".info");
        if (info.style.display === "none" || info.style.display === "") {
          info.style.display = "block";
        } else {
          info.style.display = "none";
        }
      });

      countriesDiv.appendChild(card);
    });
  } catch (error) {
    countriesDiv.innerHTML = "<p>Kunde inte hämta länder.</p>";
    console.log(error);
  }
}

