console.log("MEMENTO initialized.");

const STORAGE_KEY = "memento_memories";

const addButton = document.getElementById("add-memory-btn");
const memoryGrid = document.getElementById("memory-grid");

function getToday() {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000).toISOString().split("T")[0];
}

function getMemories() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveMemories(memories) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(memories));
}

function escapeHTML(value = "") {
  return String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[char],
  );
}

function formatDate(datestring) {
  return new Date(datestring + "T12:00:00").toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

const modal = document.createElement("div");
modal.className = "memory-modal";
modal.id = "memory-modal";

modal.innerHTML = `
  <div class="modal-content">

    <div class="modal-header">
      <div>
        <span class="eyebrow">YOUR PERSONAL ARCHIVE</span>
        <h2>Keep this <em>moment.</em></h2>
      </div>
      <button type="button" class="modal-close" id="close-modal">×</button>
    </div>

    <form id="memory-form">

      <label for="memory-title">Memory title</label>
      <input
        type="text"
        id="memory-title"
        placeholder="Give this moment a name..."
        maxlength="70"
        required
      >

      <label for="memory-description">Your thoughts</label>
      <textarea
        id="memory-description"
        placeholder="Write something worth remembering..."
        rows="4"
        maxlength="500"
      ></textarea>

      <div class="form-row">
        <div>
          <label for="memory-date">Date</label>
          <input type="date" id="memory-date" value="${getToday()}" required>
        </div>

        <div>
          <label for
          ="memory-category">Category</label>
          <select id="memory-category">
            <option value="Personal">Personal</option>
            <option value="Friends">Friends</option>
            <option value="Travel">Travel</option>
            <option value="Family">Family</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <label for="memory-image">Add a photograph</label>
      <input
        type="file"
        id="memory-image"
        accept="image/jpeg,image/png,image/webp"
      >


      <div class="image-preview" id="image-preview">
        <span>Your photograph will appear here</span>
      </div>

      <div class="modal-actions">
        <button type="button" class="cancel-btn" id="cancel-modal">
          Cancel
        </button>


        <button type="submit" class="save-btn">
          Save memory ↗
        </button>
      </div>

    </form>
  </div>
`;

document.body.appendChild(modal);

function openModal() {
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("active");
  document.body.style.overflow = "";
}

addButton.addEventListener("click", openModal);

document.getElementById("close-modal").addEventListener("click", closeModal);
document.getElementById("cancel-modal").addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("active")) {
    closeModal();
  }
});

let uploadedImage = "";

const imageInput = document.getElementById("memory-image");
const imagePreview = document.getElementById("image-preview");

imageInput.addEventListener("change", () => {
  const file = imageInput.files[0];

  uploadedImage = "";
  imagePreview.innerHTML = "<span>Your photograph will appear here</span>";

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please select an image.");
    imageInput.value = "";
    return;
  }

  if (file.size > 1024 * 1024) {
    alert("Please choose an image smaller than 1 MB");
    imageInput.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = (event) => {
    uploadedImage = event.target.result;

    const image = document.createElement("img");
    image.src = uploadedImage;
    image.alt = "memory preview";

    imagePreview.replaceChildren(image);
  };
  reader.readAsDataURL(file);
});

document.getElementById("memory-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const memory = {
    id: crypto.randomUUID(),
    title: document.getElementById("memory-title").value.trim(),
    description: document.getElementById("memory-description").value.trim(),
    date: document.getElementById("memory-date").value,
    category: document.getElementById("memory-category").value,
    image: uploadedImage,
  };

  if (!memory.title || !memory.date) return;

  const memories = getMemories();
  memories.unshift(memory);

  try {
    saveMemories(memories);
  } catch (error) {
    alert("Storage is full. Try using a smaller image.");
    return;
  }

  document.getElementById("memory-form").reset();
  uploadedImage = "";
  imagePreview.innerHTML = "<span>Your photograph will appear here</span>";

  closeModal();
  renderMemories();
});

function renderMemories() {
  const memories = getMemories();

  if (memories.length === 0) {
    memoryGrid.innerHTML = `
      <div class="empty-memory">
        <h3>Nothing here, yet.</h3>
        <p>Your little moments will find a home here.</p>
      </div>
    `;
    return;
  }

  memoryGrid.innerHTML = memories
    .map(
      (memory, index) =>
        `
    <article class="memory-card">

      <div class="memory-image">
        ${
          memory.image
            ? `<img src="${memory.image}" alt="${escapeHTML(memory.title)}">`
            : `<div class="memory-placeholder">A moment worth keeping.</div>`
        }
      </div>

      <div class="memory-info">

        <span>
          ${escapeHTML(memory.category)} · ${String(index + 1).padStart(2, "0")}
        </span>

        <h3>${escapeHTML(memory.title)}</h3>

        <p>${escapeHTML(formatDate(memory.date))}</p>

        ${
          memory.description
            ? `<p class="memory-description">${escapeHTML(memory.description)}</p>`
            : ""
        }

        <button
          class="delete-memory-btn"
          data-id="${escapeHTML(memory.id)}"
          type="button"
        >
          Remove memory ×
        </button>

      </div>
    </article>
  `,
    )
    .join("");
}

memoryGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".delete-memory-btn");

  if (!button) return;

  if (!confirm("Remove this memory from your archive?")) return;

  const memories = getMemories().filter(
    (memory) => memory.id !== button.dataset.id,
  );

  saveMemories(memories);
  renderMemories();
});

renderMemories();

console.log("MEMENTO archive ready.");
