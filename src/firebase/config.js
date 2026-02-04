import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
apiKey: "AIzaSyClpKXndAOpAk4_cm6N81cBiJySLw_oVh8",
authDomain: "feria-emprendedores-app.firebaseapp.com",
databaseURL: "https://feria-emprendedores-app-default-rtdb.firebaseio.com",
projectId: "feria-emprendedores-app",
storageBucket: "feria-emprendedores-app.appspot.com",
messagingSenderId: "103836552642",
appId: "1:103836552642:web:12e39b45382b9d50225a5b"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const database = getDatabase(app);
