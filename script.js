// ===== Toggle Password Visibility =====
function togglePassword(fieldId, iconId) {
  const field = document.getElementById(fieldId);
  const icon = document.getElementById(iconId);
  if (field.type === "password") {
    field.type = "text";
    icon.textContent = "🙈";
  } else {
    field.type = "password";
    icon.textContent = "👁️";
  }
}

// ===== Email Format Validator =====
function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// ===== Show Alert =====
function showAlert(id, message, type) {
  const alert = document.getElementById(id);
  alert.className = `alert alert-${type}`;
  alert.textContent = message;
  alert.classList.remove("d-none");
  setTimeout(() => alert.classList.add("d-none"), 4000);
}

// ===== LOGIN HANDLER =====
function handleLogin() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (!email || !password) {
    showAlert("loginAlert", "⚠️ Please fill in all fields.", "warning");
    return;
  }

  if (!isValidEmail(email)) {
    showAlert("loginAlert", "❌ Please enter a valid email address.", "danger");
    return;
  }

  if (password.length < 8) {
    showAlert("loginAlert", "❌ Password must be at least 8 characters.", "danger");
    return;
  }

  // Simulate AJAX check (dummy)
  showAlert("loginAlert", "✅ Login successful! Redirecting...", "success");
  setTimeout(() => {
    alert("Welcome! (Backend not connected yet — PHP will handle this in Task 3)");
  }, 1500);
}

// ===== REGISTER HANDLER =====
function handleRegister() {
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value.trim();
  const confirm = document.getElementById("regConfirm").value.trim();

  if (!name || !email || !password || !confirm) {
    showAlert("registerAlert", "⚠️ Please fill in all fields.", "warning");
    return;
  }

  if (!isValidEmail(email)) {
    showAlert("registerAlert", "❌ Invalid email format.", "danger");
    return;
  }

  if (password.length < 8) {
    showAlert("registerAlert", "❌ Password must be at least 8 characters.", "danger");
    return;
  }

  if (password !== confirm) {
    showAlert("registerAlert", "❌ Passwords do not match.", "danger");
    document.getElementById("matchMsg").textContent = "❌ Passwords do not match";
    document.getElementById("matchMsg").style.color = "red";
    return;
  }

  document.getElementById("matchMsg").textContent = "✅ Passwords match!";
  document.getElementById("matchMsg").style.color = "green";

  // Simulate AJAX dummy email check
  const takenEmails = ["test@test.com", "admin@myapp.com"];
  if (takenEmails.includes(email)) {
    showAlert("registerAlert", "❌ This email is already registered.", "danger");
    document.getElementById("emailCheck").textContent = "❌ Email already exists";
    document.getElementById("emailCheck").style.color = "red";
    return;
  }

  document.getElementById("emailCheck").textContent = "✅ Email is available";
  document.getElementById("emailCheck").style.color = "green";

  showAlert("registerAlert", "✅ Registration successful!", "success");
  setTimeout(() => {
    alert("Registered! (PHP backend will save to MySQL in Task 3)");
  }, 1500);
}

// ===== Live Password Match Check =====
document.addEventListener("DOMContentLoaded", () => {
  const confirmField = document.getElementById("regConfirm");
  if (confirmField) {
    confirmField.addEventListener("keyup", () => {
      const pass = document.getElementById("regPassword").value;
      const confirm = confirmField.value;
      const msg = document.getElementById("matchMsg");
      if (confirm === "") {
        msg.textContent = "";
      } else if (pass === confirm) {
        msg.textContent = "✅ Passwords match!";
        msg.style.color = "green";
      } else {
        msg.textContent = "❌ Passwords do not match";
        msg.style.color = "red";
      }
    });
  }
});