import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";
import { firebaseConfig } from "../config";

const db = getFirestore(initializeApp(firebaseConfig));

// Guarda una solicitud de contacto en la colección "contactos".
export function saveContact(data) {
  return addDoc(collection(db, "contactos"), { ...data, createdAt: serverTimestamp() });
}
