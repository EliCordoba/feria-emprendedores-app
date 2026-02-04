import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { database } from "../firebase/config";
import { ref, get } from "firebase/database";
import {
  fetchEmprendedoresLocal,
  insertEmprendedor,
} from "../database/sqlite";

export const fetchEmprendedores = createAsyncThunk(
  "emprendedores/fetchEmprendedores",
  async () => {
    try {
      const localData = await fetchEmprendedoresLocal();
      if (localData.length > 0) return localData;

      const snapshot = await get(ref(database, "emprendedores"));
      if (snapshot.exists()) {
        const data = Object.values(snapshot.val());

        for (const emp of data) {
          await insertEmprendedor({
            id: emp.id,
            nombre: emp.nombre,
            categoria: emp.categoria,
            imagen: emp.imagen ?? null,
          });
        }
        return data;
      }
      return [];
    } catch {
      return [];
    }
  }
);

const emprendedoresSlice = createSlice({
  name: "emprendedores",
  initialState: {
    lista: [],
    seleccionado: null,
    loading: false,
  },
  reducers: {
    seleccionarEmprendedor: (state, action) => {
      state.seleccionado = action.payload;
    },
    actualizarEmprendedor: (state, action) => {
      const index = state.lista.findIndex(
        (e) => e.id === action.payload.id
      );
      if (index !== -1) {
        state.lista[index] = action.payload;
      }
      state.seleccionado = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmprendedores.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchEmprendedores.fulfilled, (state, action) => {
        state.loading = false;
        state.lista = action.payload;
      })
      .addCase(fetchEmprendedores.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const {
  seleccionarEmprendedor,
  actualizarEmprendedor,
} = emprendedoresSlice.actions;

export default emprendedoresSlice.reducer;
