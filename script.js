// Volunteer Form Submission Handler
const volunteerForm = document.getElementById("volunteerForm");
const formFeedback = document.getElementById("formFeedback");

if (volunteerForm && formFeedback) {
  volunteerForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("volunteerName").value.trim();
    const selectedTask = volunteerForm.querySelector('input[name="task"]:checked');
    const taskValue = selectedTask ? selectedTask.value : "a volunteer task";

    formFeedback.textContent = `Thank you, ${name || "Volunteer"}! Your sign-up for "${taskValue}" has been recorded locally.`;
    volunteerForm.reset();
  });
}

// Contact Buttons Handler on Home Page
const contactButtons = document.querySelectorAll("button[data-contact]");
const contactDetail = document.getElementById("contactDetail");

if (contactButtons.length && contactDetail) {
  contactButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      contactDetail.textContent = btn.getAttribute("data-contact");
    });
  });
}

// Load Dynamic Events from data/events.json (updated via /admin)
async function loadDynamicEvents() {
  const container = document.getElementById("upcoming-events-list");
  if (!container) return;

  try {
    const res = await fetch("data/events.json");
    if (!res.ok) throw new Error("Failed to load events");
    const data = await res.json();
    const events = Array.isArray(data.events) ? data.events : [];

    events.sort((a, b) => (b.date || "").localeCompare(a.date || ""));

    if (!events.length) {
      container.innerHTML = `<p class="body-copy">No upcoming events posted yet.</p>`;
      return;
    }

    container.innerHTML = events
      .map((ev) => {
        const imgSrc = ev.image ? ev.image.replace(/^\/+/, "") : "";
        const imgTag = imgSrc ? `<img src="${imgSrc}" alt="${ev.title || "Event photo"}" />` : "";
        return `
          <article class="event-item-card">
            ${imgTag}
            <div class="event-item-body">
              <div class="event-item-meta">${ev.date || ""} ${ev.location ? `· ${ev.location}` : ""}</div>
              <h3>${ev.title || "Untitled Event"}</h3>
              <p>${ev.description || ""}</p>
            </div>
          </article>
        `;
      })
      .join("");
  } catch (err) {
    console.error("Error loading dynamic events:", err);
  }
}

loadDynamicEvents();