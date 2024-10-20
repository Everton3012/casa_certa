import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
    apiKey: "AIzaSyAYsO_03onU845JNi00SrZR0cdbZRjs494",
    authDomain: "casa-certa.firebaseapp.com",
    projectId: "casa-certa",
    storageBucket: "casa-certa.appspot.com",
    messagingSenderId: "479987979923",
    appId: "1:479987979923:web:bc6ab227bc19539a4b5f66"
};

const firebaseApp = initializeApp(firebaseConfig);

const db = getFirestore(firebaseApp);

export { db };
