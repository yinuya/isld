/* Firebase web configuration supplied for this project.
   A Firebase API key identifies the project; protect database writes with rules
   and Firebase Authentication. Do not put service-account credentials here. */
window.ISLD_FIREBASE_CONFIG = {
  apiKey: "AIzaSyBa3niWQrOFp2K2TKQkwUQT16TCY0h3H8w",
  authDomain: "isl-app30.firebaseapp.com",
  databaseURL: "https://isl-app30-default-rtdb.firebaseio.com",
  projectId: "isl-app30",
  storageBucket: "isl-app30.firebasestorage.app",
  messagingSenderId: "972054159639",
  appId: "1:972054159639:web:dc269907abf392b8329752",
  measurementId: "G-VW7GY71KVT"
};
window.ISLD_FIREBASE_ENABLED = !!(window.firebase && window.ISLD_FIREBASE_CONFIG && window.ISLD_FIREBASE_CONFIG.apiKey);
if (window.ISLD_FIREBASE_ENABLED) {
  try {
    if (!firebase.apps.length) firebase.initializeApp(window.ISLD_FIREBASE_CONFIG);
    window.ISLD_DB = firebase.database();
  } catch (error) { console.warn("Firebase initialization unavailable:", error); }
}
