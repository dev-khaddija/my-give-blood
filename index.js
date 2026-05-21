/* =========================
   GLOBAL DATA (DATABASE)
========================= */

// donors stores every person who signs up as a blood donor.
// We load this from localStorage so the data stays when the browser closes.
let donors = JSON.parse(localStorage.getItem("donors")) || [];

// requests stores the blood requests made on the site.
// This also loads from localStorage to keep request history between visits.
let requests = JSON.parse(localStorage.getItem("requests")) || [];

// Save donors array to localStorage so the donor data is kept across browser reloads.
function saveDonors() {
  localStorage.setItem("donors", JSON.stringify(donors));
}

// Save requests array to localStorage so the request data is kept across browser reloads.
function saveRequests() {
  localStorage.setItem("requests", JSON.stringify(requests));
}

// Update the home page counters for donors and requests.
// These values appear in the home page stats cards.
function updateHomeStats() {
  let donorStat = document.getElementById("stat-donors");
  let requestStat = document.getElementById("stat-requests");

  if (donorStat) {
    donorStat.innerText = donors.length;
  }
  if (requestStat) {
    requestStat.innerText = requests.length;
  }
}

/* =========================
   DONATE PAGE LOGIC
========================= */

// Select the donor form element on the donate page, if this page includes it.
const form = document.getElementById("donorForm");

if (form) {
  // Find the element that shows status messages on the donate page.
  const donorMsg = document.getElementById("donorMsg");

  // When the donor form is submitted, run this function.
  form.addEventListener("submit", function(e) {
    // Stop the browser from reloading the page when the form sends.
    e.preventDefault();

    // Read the values the user typed into the form fields.
    const name = document.getElementById("name").value.trim();
    const blood = document.getElementById("blood").value;
    const location = document.getElementById("location").value.trim();

    // If any field is empty, show an error and do not save the donor.
    if (!name || !blood || !location) {
      if (donorMsg) {
        donorMsg.innerText = "Please complete all donor fields.";
        donorMsg.className = "status-message error";
      }
      return;
    }

    // Create a new donor object with the collected details.
    const donor = { name, blood, location };
    donors.push(donor); // Add the new donor to the donors array.
    saveDonors(); // Save the donors list to localStorage.

    if (donorMsg) {
      donorMsg.innerText = "Donor added successfully ❤️";
      donorMsg.className = "status-message success";
    }

    form.reset(); // Clear the form fields so the user can enter another donor.
    updateHomeStats(); // Refresh the home page counters for donors and requests.
  });
}

/* =========================
   DONORS PAGE LOGIC
========================= */

// Render the donor list on the donors page. Optional search text filters results.
function renderDonors(filterText = "") {
  const list = document.getElementById("donorList");
  const donorCount = document.getElementById("donorCount");
  if (!list) return; // Stop if this page does not have a donor list.

  list.innerHTML = ""; // Clear old donor items.
  const query = filterText.trim().toLowerCase(); // Prepare the search query.

  // Filter donors by name, blood type, or location if search text exists.
  const filtered = donors.filter(d => {
    if (!query) return true; // If no search text, keep all donors.
    return (
      d.name.toLowerCase().includes(query) ||
      d.blood.toLowerCase().includes(query) ||
      d.location.toLowerCase().includes(query)
    );
  });

  if (donorCount) {
    donorCount.innerText = `${filtered.length} donor${filtered.length === 1 ? "" : "s"} found`;
  }

  if (filtered.length === 0) {
    list.innerHTML = '<p class="empty-state">No matching donors found. Add a donor or change the search.</p>';
    return; // Stop after showing the empty message.
  }

  // Create a card for each donor and add it to the page.
  filtered.forEach(function(d) {
    let card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <b>${d.name}</b><br>
      Blood: ${d.blood}<br>
      Location: ${d.location}
    `;
    list.appendChild(card);
  });
}

const donorList = document.getElementById("donorList");
if (donorList) {
  renderDonors(); // Show donors immediately when the page loads.
  const searchInput = document.getElementById("donorSearch");
  if (searchInput) {
    // Update the donor list while the user types.
    searchInput.addEventListener("input", function() {
      renderDonors(searchInput.value);
    });
  }
}

/* =========================
   REQUEST PAGE LOGIC
========================= */

// Select the request button on the request page, if present.
const requestBtn = document.getElementById("requestBtn");

if (requestBtn) {
  requestBtn.addEventListener("click", function() {
    // Read input values from the request form.
    const patientName = document.getElementById("patientName").value.trim();
    const bloodNeeded = document.getElementById("bloodNeeded").value.trim();
    const hospital = document.getElementById("hospital").value.trim();
    const requestMsg = document.getElementById("requestMsg");

    // Validate required fields before saving the request.
    if (!patientName || !bloodNeeded || !hospital) {
      if (requestMsg) {
        requestMsg.innerText = "Please fill all request fields before sending.";
        requestMsg.className = "status-message error";
      }
      return;
    }

    // Find any donors that match the requested blood type.
    const matches = findMatch(bloodNeeded);
    const matchText = matches.length
      ? `We found ${matches.length} eligible donor${matches.length === 1 ? "" : "s"} for ${bloodNeeded}.`
      : "No eligible donors available for this blood group right now.";

    if (requestMsg) {
      requestMsg.innerText = `Request sent for ${bloodNeeded} blood for ${patientName} at ${hospital}. ${matchText}`;
      requestMsg.className = `status-message ${matches.length ? "success" : "error"}`;
    }

    // Add the blood request to the request list.
    requests.push({
      patientName,
      bloodNeeded,
      hospital,
      date: new Date().toISOString()
    });
    saveRequests(); // Save requests into localStorage.
    updateHomeStats(); // Refresh the home page stats.
  });
}

/* =========================
   MATCHING SYSTEM
========================= */

// Return donors whose blood type exactly matches the requested type.
function findMatch(bloodType) {
  return donors.filter(d => d.blood.toLowerCase() === bloodType.toLowerCase());
}

/* =========================
   CONTACT FORM LOGIC
========================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function(e) {
    e.preventDefault(); // Prevent page reload.

    let name = document.getElementById("cname").value;
    let email = document.getElementById("cemail").value;
    let message = document.getElementById("cmessage").value;

    if (name === "" || email === "" || message === "") {
      document.getElementById("msg").innerText = "❌ Please fill all fields";
      return;
    }

    document.getElementById("msg").innerText = "✅ Message sent successfully! We will reply soon.";
    contactForm.reset(); // Clear the contact form after sending.
  });
}

/* =========================
   HOSPITAL PAGE INFO
========================= */

// Placeholder check for future hospital page behavior. It currently finds the element if present.
const hospitals = document.getElementById("hospitalsInfo");

if (hospitals) {
  // Log that the hospitals page has loaded
  console.log("Hospitals page loaded ✔");
}

// Update home page statistics on page load
updateHomeStats();
// Log that the BloodLink system has loaded
console.log("BloodLink system loaded ✔");