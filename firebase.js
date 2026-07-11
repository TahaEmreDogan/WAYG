const firebaseConfig = window.WAYG_FIREBASE_CONFIG;

if (!firebaseConfig) {
    throw new Error("Firebase config missing. Copy firebase.config.example.js to firebase.config.js and fill your project values.");
}

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

var auth = window.auth = firebase.auth();

var db = window.db = firebase.firestore();
