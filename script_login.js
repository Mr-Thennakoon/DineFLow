function goHome() {
   window.location.href = "index.html";
}

function loginDemo() {
  const demoMember = {
    name: "Kasun Perera",
    email: "kasun@dineflow.com",
    points: 420,
    isDemo: true
  };
  localStorage.setItem("currentMember", JSON.stringify(demoMember));
  window.location.href = "member.html";
}

const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const member = {
      name: document.getElementById("fullName").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      email: document.getElementById("registerEmail").value.trim().toLowerCase(),
      address: document.getElementById("address").value.trim(),
      password: document.getElementById("registerPassword").value,
      points: 150,
      isDemo: false
    };

    let accounts = JSON.parse(localStorage.getItem("members")) || [];
    const alreadyExists = accounts.some(account => account.email === member.email);

    if (alreadyExists || member.email === "kasun@dineflow.com") {
      alert("This email is already registered. Please sign in.");
      return;
    }

    accounts.push(member);
    localStorage.setItem("members", JSON.stringify(accounts));

    // Sign in only after successful account creation
    localStorage.setItem("currentMember", JSON.stringify(member));
    alert("Account created successfully!");
    window.location.href = "member.html";
  });
}

const signInForm = document.getElementById("signInForm");
if (signInForm) {
  signInForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const accounts = JSON.parse(localStorage.getItem("members")) || [];
    const member = accounts.find(account =>
      account.email === email && account.password === password
    );

    if (member) {
      localStorage.setItem("currentMember", JSON.stringify(member));
      window.location.href = "member.html";
    } else {
      alert("Account not found or password is incorrect. Please create an account first.");
    }
  });
}

if (window.location.pathname.endsWith("member.html")) {
  const member = JSON.parse(localStorage.getItem("currentMember"));

  if (!member) {
    window.location.href = "signin.html";
  } else {
    document.getElementById("memberName").textContent = "Welcome, " + member.name;
    document.getElementById("memberEmail").textContent = member.email;
    document.getElementById("points").textContent = member.points;
    document.getElementById("rewardPoints").textContent = member.points;
  }
}

function showTab(tabName, clickedButton) {
  document.querySelectorAll(".tab-content").forEach(section => section.classList.add("hidden"));
  document.getElementById(tabName).classList.remove("hidden");

  document.querySelectorAll(".tabs button").forEach(button => button.classList.remove("selected"));
  clickedButton.classList.add("selected");
}

function signOut() {
  localStorage.removeItem("currentMember");
  window.location.href = "signin.html";
}

function applyCoupon(code) {
  alert(code + " applied to your cart!");
}

function quickAdd(foodName) {
  alert(foodName + " added to your cart!");
}
