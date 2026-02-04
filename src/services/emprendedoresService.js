import { ref, set, get } from "firebase/database";
import { database } from "../firebase/config";

export const guardarEmprendedores = async (emprendedores) => {
await set(ref(database, "emprendedores"), emprendedores);
};

export const obtenerEmprendedores = async () => {
const snapshot = await get(ref(database, "emprendedores"));
if (snapshot.exists()) {
    return snapshot.val();
}
return [];
};
