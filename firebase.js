const firebaseConfig = window.WAYG_FIREBASE_CONFIG;

var auth = window.auth = null;
var googleProvider = window.googleProvider = null;
var db = window.db = null;

if (!firebaseConfig) {
    document.documentElement.classList.add("firebase-unavailable");
    console.warn("[WAYG] Firebase yapılandırması bulunamadı; uygulama çevrimdışı veriyle açıldı.");
} else {
    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
    }

    auth = window.auth = firebase.auth();
    googleProvider = window.googleProvider = new firebase.auth.GoogleAuthProvider();
    googleProvider.setCustomParameters({ prompt: "select_account" });

    db = window.db = firebase.firestore();
}
