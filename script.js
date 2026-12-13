// test comment meian
// Volunteer Form Submission Handler (sends to Google Sheets)
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxxwAuEMpvGBGCwS3OX7_Hk_0I16en1Ed2asjgstjHqsmu3jlhrHsCXDn6g_-3hO-6u/exec";

const volunteerForm = document.getElementById("volunteerForm");
const formFeedback = document.getElementById("formFeedback");

if (volunteerForm && formFeedback) {
  volunteerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitBtn = volunteerForm.querySelector(".btn-submit");
    const name = document.getElementById("volunteerName").value.trim();
    const selectedTask = volunteerForm.querySelector('input[name="task"]:checked');
    const taskValue = selectedTask ? selectedTask.value : "";
    const experience = document.getElementById("volunteerExperience").value.trim();

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Submitting...";
    }

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          name,
          task: taskValue,
          experience,
        }),
      });

      formFeedback.style.color = "#15803d";
      formFeedback.textContent = `Thank you, ${name || "Volunteer"}! Your sign-up for "${taskValue}" has been recorded.`;
      volunteerForm.reset();
    } catch (err) {
      formFeedback.style.color = "#b91c1c";
      formFeedback.textContent = "Could not send your sign-up. Please try again.";
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Submit";
      }
    }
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
