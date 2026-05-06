// ==========================
// SELECT ELEMENTS
// ==========================
const form = document.querySelector("form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const githubInput = document.getElementById("github");
const avatarInput = document.getElementById("avatar");

const previewContainer = document.getElementById("previewContainer");
const uploadText = document.querySelector(".upload-text");

const imageActions = document.getElementById("imageActions");
const removeBtn = document.getElementById("removeImage");
const changeBtn = document.getElementById("changeImage");

const avatarError = document.getElementById("avatarError");

// store default icon
const defaultPreview = previewContainer.innerHTML;


// ==========================
// DEBUG (IMPORTANT)
// ==========================
console.log("JS loaded");
console.log("avatarInput:", avatarInput);


// ==========================
// IMAGE UPLOAD
// ==========================
avatarInput.addEventListener("change", () => {
  console.log("File selected"); // 🔥 DEBUG

  const file = avatarInput.files[0];

  if (!file) return;

  // validate type
  if (!["image/png", "image/jpeg"].includes(file.type)) {
    avatarError.textContent = "Only PNG or JPG allowed";
    return;
  }

  // validate size
  if (file.size > 500 * 1024) {
    avatarError.textContent = "Max size is 500KB";
    return;
  }

  avatarError.textContent = "";

  // preview image
  const img = document.createElement("img");
  img.src = URL.createObjectURL(file);
  img.style.width = "100%";
  img.style.height = "100%";
  img.style.objectFit = "cover";

  previewContainer.innerHTML = "";
  previewContainer.appendChild(img);

  uploadText.textContent = file.name;

  // show buttons
  imageActions.classList.remove("hidden");
});


// ==========================
// REMOVE IMAGE
// ==========================
removeBtn.addEventListener("click", (e) => {
  e.preventDefault();

  avatarInput.value = "";

  previewContainer.innerHTML = defaultPreview;

  uploadText.textContent = "Drag and drop or click to upload";

  imageActions.classList.add("hidden");
});


// ==========================
// CHANGE IMAGE
// ==========================
changeBtn.addEventListener("click", (e) => {
  e.preventDefault();

  avatarInput.click();
});


// ==========================
// SUBMIT FORM
// ==========================
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("name", nameInput.value);
  formData.append("email", emailInput.value);
  formData.append("github", githubInput.value);
  formData.append("avatar", avatarInput.files[0]);

  try {
    const response = await fetch("http://localhost:5000/api/tickets", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    window.location.href = `ticket.html?id=${data.data.id}`;

  } catch (error) {
    console.log(error);
  }
});