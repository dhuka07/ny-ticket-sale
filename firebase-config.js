// 1) Paste the firebaseConfig object from Firebase console → Project settings → Your apps → Web app.
export const firebaseConfig = {
  apiKey: "PASTE_HERE",
  authDomain: "PASTE_HERE.firebaseapp.com",
  projectId: "PASTE_HERE",
  storageBucket: "PASTE_HERE.appspot.com",
  messagingSenderId: "PASTE_HERE",
  appId: "PASTE_HERE"
};

// 2) Organizers: these Google emails can change prices, hold chairs and manage the volunteer list.
//    Use the same emails in firestore.rules.
export const ADMIN_EMAILS = [
  "your-email@gmail.com"
];
