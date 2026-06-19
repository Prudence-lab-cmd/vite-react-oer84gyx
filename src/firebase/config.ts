import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
apiKey: "AIzaSyBigh7h3Fof8I3V_qsojP3W0Bj6qybWoNc",
authDomain: "school-portal-af764.firebaseapp.com",
projectId: "school-portal-af764",
storageBucket: "school-portal-af764.firebasestorage.app",
messagingSenderId: "315173171845",
appId: "1:315173171845:web:05c7cb7fd925e01555afec"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
