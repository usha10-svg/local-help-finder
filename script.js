let helpers = [];

// Load data from JSON
fetch("data.json")
  .then(response => response.json())
  .then(data => {
    helpers = data;
    showHelpers(helpers);
  });

// Show helpers on screen
function showHelpers(list) {

  let resultDiv = document.getElementById("results");
  resultDiv.innerHTML = "";

  list.forEach(helper => {

    let card = `
      <div class="card">
        <h3>${helper.name}</h3>
        <p><b>Service:</b> ${helper.service}</p>
        <p><b>Area:</b> ${helper.area}</p>
        <a class="call-btn" href="tel:${helper.phone}">
          Call Now
        </a>
      </div>
    `;

    resultDiv.innerHTML += card;
  });
}

// Search Feature
document.getElementById("searchBox")
.addEventListener("input", function () {

  let text = this.value.toLowerCase();

  let filtered = helpers.filter(helper =>
    helper.service.toLowerCase().includes(text)
  );

  showHelpers(filtered);
});

// Area Filter
document.getElementById("areaFilter")
.addEventListener("change", function () {

  let area = this.value;

  let filtered = helpers.filter(helper =>
    area === "" || helper.area === area
  );

  showHelpers(filtered);
});
