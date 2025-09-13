
import { initializeApp } from "firebase/app";
import {
    createUserWithEmailAndPassword,
    getAuth,
    signInWithEmailAndPassword,
    signOut
} from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";




const firebaseConfig = {
  apiKey: "AIzaSyBJ475-r_yKgZ9Py5fbsESQVVX3KFgxKT0",
  authDomain: "netflix-clone-b72f4.firebaseapp.com",
  projectId: "netflix-clone-b72f4",
  storageBucket: "netflix-clone-b72f4.firebasestorage.app",
  messagingSenderId: "826256769579",
  appId: "1:826256769579:web:77b748f28b5ba7b744e06e",
  measurementId: "G-7TWY3RLM48"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const db = getFirestore(app)

const signup = async (name,email,password) =>{
    try{
        const res = await createUserWithEmailAndPassword(auth, email, password)
        const user = res.user;
        await addDoc(collection(db, "user"), {
            uid: user.uid,
            name,
            authProvider : "local",
            email,
        })
    }catch (error){
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
    }
}
const login = async(email,password)=>{
    try{
        await signInWithEmailAndPassword(auth, email,password)
    }catch(error){
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
    }
}

const logout = ()=> {
    signOut(auth);
}

export {auth, db, login, signup, logout};