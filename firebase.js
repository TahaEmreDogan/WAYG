const firebaseConfig = window.WAYG_FIREBASE_CONFIG;

if (!firebaseConfig) {
    throw new Error("Firebase config missing. Copy firebase.config.example.js to firebase.config.js and fill your project values.");
}

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();

const db = firebase.firestore();
