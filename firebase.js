// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getDatabase, ref, get,set } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-database.js";
import { getAuth, createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut   } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC1HlFV8E_g8N6dgRr1LvtDvZ4TjioCtmo",
  authDomain: "ekpaideutiko-logismiko-1e7cd.firebaseapp.com",
  projectId: "ekpaideutiko-logismiko-1e7cd",
  storageBucket: "ekpaideutiko-logismiko-1e7cd.firebasestorage.app",
  messagingSenderId: "561236236199",
  appId: "1:561236236199:web:6a85af84c6035d3e918882",
  measurementId: "G-H9YR2MVBVV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const auth = getAuth(app);

export async function read(path){
    const dbRef = ref(database, path);
    try {
        const snapshot = await get(dbRef);
        if (snapshot.exists()) {
        return snapshot.val();
        } else {
        alert("No data available");
        return null;
        }
    } catch (error) {
        alert(`Error reading data: ${error.message}`);
        return null;
    }
}
export async function readwithouterror(path){
    const dbRef = ref(database, path);
    try {
        const snapshot = await get(dbRef);
        if (snapshot.exists()) {
        return snapshot.val();
        } else {
        return null;
        }
    } catch (error) {
        alert(`Error reading data: ${error.message}`);
        return null;
    }
}
export async function write(path, data){
    const dbRef = ref(database, path);
    try {
        await set(dbRef, data);
    } catch (error) {
        alert(`Error writing data: ${error.message}`);
    }
}
export async function createUser(email, password) {
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        alert("User created successfully");
        return user.uid;
    } catch (error) {
        alert(`Error creating user: ${error.message}`);
        return null;
    }
}
export async function signIn(email, password) {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        return user.uid;
    } catch (error) {
        if (error.code === 'auth/invalid-credential') {
            alert("Incorrect credentials. Please try again.");
            return null;
        }
        alert(`Error signing in: ${error.message}`);
        return null;
    }
}
export async function Logout() {
    try {
        await signOut(auth);
    } catch (error) {
        alert(`Error logging out: ${error.message}`);
    }
}