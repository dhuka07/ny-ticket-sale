// 1) Paste the firebaseConfig object from Firebase console → Project settings → Your apps → Web app.
export const firebaseConfig = {
  apiKey: "AIzaSyDk6-7VEitT4I4MnEWAVxugOQbnQWeiOfI",
  authDomain: "ticketsale-e3cd9.firebaseapp.com",
  projectId: "ticketsale-e3cd9",
  storageBucket: "ticketsale-e3cd9.firebasestorage.app",
  messagingSenderId: "925131129189",
  appId: "1:925131129189:web:3366de82683a3d1c20a18c"
};

// 2) Organizers: these Google emails can change prices, hold chairs and manage the volunteer list.
//    Use the same emails in firestore.rules.
export const ADMIN_EMAILS = [
  "saifdhuka07@gmail.com", "naurin.mak95@gmail.com", "donmills.captain@gmail.com"
];
