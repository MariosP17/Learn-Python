import { readwithouterror } from '/firebase.js';
window.onload = async () => {
    const user = localStorage.getItem("user");
    const userId = user ? JSON.parse(user).userId : null;
    const name = user ? JSON.parse(user).name : null;
    if (!userId || (userId && await readwithouterror(`${userId}/details`) == null)) {
        window.location.href = '/';
    }
}