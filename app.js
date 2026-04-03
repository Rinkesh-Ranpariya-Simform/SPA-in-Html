function getUsers() {
  return JSON.parse(localStorage.getItem("users") || "[]");
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

function getIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id");
}

function setURL(id = "") {
  const url = id ? `?id=${id}` : "/";
  history.pushState({}, "", url);
}

function goToForm(id = null) {
  setURL(id);
  renderForm();
}

function goToList() {
  setURL();
  renderList();
}

function renderList() {
  const users = getUsers();

  let html = "<h2>User List</h2>";

  if (users.length === 0) {
    html += "<p>No users found.</p>";
  } else {
    users.forEach(user => {
      html += `
        <div class="card">
          <strong>${user.name}</strong><br>
          ${user.email}<br><br>
          <button onclick="goToForm(${user.id})">Edit</button>
          <button onclick="deleteUser(${user.id})">Delete</button>
        </div>
      `;
    });
  }

  document.getElementById("app").innerHTML = html;
}

function renderForm() {
  const id = getIdFromURL();
  const users = getUsers();

  let user = { name: "", email: "" };

  if (id) {
    user = users.find(u => u.id == id) || user;
  }

  const html = `
    <h2>${id ? "Edit User" : "Create User"}</h2>
    
    <input id="name" placeholder="Name" value="${user.name}" />
    <input id="email" placeholder="Email" value="${user.email}" />
    
    <button onclick="saveUser(${id || "null"})">
      ${id ? "Update" : "Create"}
    </button>
    
    <button onclick="goToList()">Cancel</button>
  `;

  document.getElementById("app").innerHTML = html;
}

function saveUser(id) {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  if (!name || !email) {
    alert("Please fill all fields");
    return;
  }

  const users = getUsers();

  if (id) {
    const index = users.findIndex(u => u.id == id);
    users[index] = { id: Number(id), name, email };
  } else {
    const newUser = {
      id: Date.now(),
      name,
      email
    };
    users.push(newUser);
  }

  saveUsers(users);
  goToList();
}

function deleteUser(id) {
  let users = getUsers();
  users = users.filter(u => u.id != id);
  saveUsers(users);
  renderList();
}

// ===== Initial Load =====
window.onload = () => {
  const id = getIdFromURL();
  if (id) {
    renderForm();
  } else {
    renderList();
  }
};

// Handle back/forward
window.onpopstate = () => {
  const id = getIdFromURL();
  if (id) renderForm();
  else renderList();
};