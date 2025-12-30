// ===== Password Hash Function =====
function hashPassword(password) {
  let hash = "";
  for (let i = 0; i < password.length; i++) {
    hash += password.charCodeAt(i).toString(16);
  }
  return hash;
}

// ===== Get Users from LocalStorage =====
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

// ===== Save Users =====
function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// ===== Register User =====
function registerUser() {
  const fname = document.getElementById("fname").value.trim();
  const lname = document.getElementById("lname").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const dob = document.getElementById("dob").value;

  // Empty fields validation
  if (!fname || !lname || !email || !password || !confirmPassword || !dob) {
    alert("All fields are required");
    return;
  }

  // Email validation
  if (!email.includes("@") || !email.includes(".")) {
    alert("Invalid email address");
    return;
  }

  // Password validation
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{7,}$/;

  if (!passwordRegex.test(password)) {
    alert(
      "Password must be at least 7 characters and include uppercase, lowercase, number and special character"
    );
    return;
  }

  // Confirm password match
  if (password !== confirmPassword) {
    alert("Password and Confirm Password do not match");
    return;
  }

  // Age validation (14+)
  const birthYear = new Date(dob).getFullYear();
  if (2025 - birthYear < 14) {
    alert("User must be at least 14 years old");
    return;
  }

  const users = getUsers();

  // Check if email already exists
  if (users.find(user => user.email === email)) {
    alert("Email already registered");
    return;
  }

  // Save user
  users.push({
    id: Date.now(),
    fname,
    lname,
    email,
    password: hashPassword(password),
    dateOfBirth: dob
  });

  saveUsers(users);
  alert("Registration successful");
  window.location.href = "login.html";
}

// ===== Login User =====
function loginUser() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const users = getUsers();
  const hashedPassword = hashPassword(password);

  const user = users.find(
    u => u.email === email && u.password === hashedPassword
  );

  if (!user) {
    alert("Invalid email or password");
    return;
  }

  localStorage.setItem("isLogin", true);
  localStorage.setItem("loginUserId", user.id);

  window.location.href = "dashboard.html";
}

// ===== Auth Guard (Protect Dashboard) =====
function checkAuth() {
  if (!localStorage.getItem("isLogin")) {
    window.location.href = "login.html";
  }
}

// ===== Prevent Access to Auth Pages =====
function preventAuthPages() {
  if (localStorage.getItem("isLogin")) {
    window.location.href = "dashboard.html";
  }
}

// ===== Load Dashboard Data =====
function loadDashboard() {
  checkAuth();

  const users = getUsers();
  const userId = Number(localStorage.getItem("loginUserId")); 
  const user = users.find(u => u.id === userId);

  document.getElementById("welcome").innerText =
    "Welcome " + user.fname + " " + user.lname;
}

// ===== Logout =====
function logout() {
  localStorage.removeItem("isLogin");
  localStorage.removeItem("loginUserId");
  window.location.href = "login.html";
}
