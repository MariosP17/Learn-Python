import {read, write, createUser, signIn,Logout,readwithouterror } from '/firebase.js';
const loginBtn = document.getElementById('login-btn');
const userBtn = document.getElementById("user-btn");
const userName = document.getElementById("user-name");
const dropdownMenu = document.getElementById("dropdown-menu");
const logoutBtn = document.getElementById("logout-btn");
const modal = document.getElementById('login-modal');
const closeModal = document.getElementById('close-modal');

const startBtn = document.getElementById('start-learning');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('signup-form');
const checkBox = document.getElementById('chk');
window.onload = async () => {
    const user = localStorage.getItem("user");
    const userId = user ? JSON.parse(user).userId : null;
    if (userId && await readwithouterror(`${userId}/details`) == null) {
        localStorage.removeItem("user");
        return;
    }
    if (userId) {
        const name = user ? JSON.parse(user).name : null;
        userName.innerText = name;
        loginBtn.classList.add('hidden');
        userBtn.classList.remove('hidden');
    }
};
registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = registerForm.name.value;
    const email = registerForm.email.value;
    const password = registerForm.pswd.value;
    showLoader();
    const userId = await createUser(email, password);
    if (userId) {
        await write(`${userId}/details`, {name: name, email: email});
        const user = {
            name: name,
            userId: userId,
        }
        localStorage.setItem("user", JSON.stringify(user));
        modal.classList.add('hidden');
        window.location.href = '/lessons';
        checkBox.checked = false;
        registerForm.reset(); 
    }
    hideLoader();
});

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = loginForm.email.value;
    const password = loginForm.pswd.value;
    showLoader();
    const userId = await signIn(email, password);
    if (userId) {
        const name = await read(`${userId}/details/name`);
        const user = {
            name: name,
            userId: userId,
        }
        localStorage.setItem("user", JSON.stringify(user));
        modal.classList.add('hidden');
        window.location.href = '/lessons';
        loginForm.reset(); 
    }
    hideLoader();
});



// Open modal and default to login
loginBtn.addEventListener('click', () => {
    modal.classList.remove('hidden');
});
logoutBtn.addEventListener('click', async () => {
    await Logout();
    localStorage.removeItem("user");
    userBtn.classList.add('hidden');
    loginBtn.classList.remove('hidden');
    dropdownMenu.style.display = "none";
});
startBtn.addEventListener('click',async () => {
    if (localStorage.getItem("user") == null) {
        modal.classList.remove('hidden');
        return;
    }
    else {
        showLoader();
        const userId = localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")).userId : null;
        if (userId && await readwithouterror(`${userId}/details`)) {
            window.location.href = '/lessons';
        }
        else {
            localStorage.removeItem("user");
        }
        hideLoader();
    }
});
// Close modal
closeModal.addEventListener('click', () => {
modal.classList.add('hidden');
});
userBtn.addEventListener("click", () => {
    dropdownMenu.classList.toggle("show");
  });
  function showLoader() {
    document.getElementById("loader").style.display = "flex";
  }
  
  // Hide loader
  function hideLoader() {
    document.getElementById("loader").style.display = "none";
  }
  document.addEventListener("click", (e) => {
    const dropdownMenu = document.getElementById("dropdown-menu");
    if (dropdownMenu && userBtn && !dropdownMenu.contains(e.target) && !userBtn.contains(e.target)) {
        dropdownMenu.classList.remove("show");
    }
});