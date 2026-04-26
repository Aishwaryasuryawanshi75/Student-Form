// Import Firebase (CDN)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDyYD6ENfC3awFxkKhL3ZgsDxyglNdkc7c",
  authDomain: "webapp3-74f8f.firebaseapp.com",
  projectId: "webapp3-74f8f",
  storageBucket: "webapp3-74f8f.firebasestorage.app",
  messagingSenderId: "764863613637",
  appId: "1:764863613637:web:00e34bc98e5a2263687eac",
  measurementId: "G-NBF5EBBVVG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Form submit
document.getElementById("studentForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let branch = document.getElementById("branch").value;

    try {
        // Save data to Firestore
        await addDoc(collection(db, "students"), {
            name: name,
            age: age,
            branch: branch
        });
        alert("Data saved successfully!");
        document.getElementById("studentForm").reset();
    } catch (error) {
        console.error("Error adding document: ", error);
        alert("Failed to save data. Check console for details.");
    }
});
