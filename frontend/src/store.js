import { configureStore, createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "./api";
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
export const login = createAsyncThunk("auth/login", async (c) => {
  const { data } = await api.post("/token/", c); localStorage.setItem("access", data.access);
  return (await api.get("/me/")).data;
});
export const loadMe = createAsyncThunk("auth/me", async () => (await api.get("/me/")).data);
const auth = createSlice({ name: "auth", initialState: { user: null, ready: false },
  reducers: { logout(s) { s.user = null; localStorage.removeItem("access"); } },
  extraReducers: (b) => b.addCase(login.fulfilled, (s, a) => { s.user = a.payload; s.ready = true; })
    .addCase(loadMe.fulfilled, (s, a) => { s.user = a.payload; s.ready = true; }).addCase(loadMe.rejected, (s) => { s.ready = true; }) });
const cart = createSlice({ name: "cart", initialState: { items: load("cart", []) }, reducers: {
  add(s, a) { const i = s.items.find((x) => x.id === a.payload.id); i ? i.qty++ : s.items.push({ id: a.payload.id, name: a.payload.name, price: a.payload.price, qty: 1 }); },
  dec(s, a) { const i = s.items.find((x) => x.id === a.payload); if (i && --i.qty <= 0) s.items = s.items.filter((x) => x.id !== a.payload); },
  clear(s) { s.items = []; } } });
const fav = createSlice({ name: "fav", initialState: { ids: load("fav", []) }, reducers: {
  toggle(s, a) { s.ids = s.ids.includes(a.payload) ? s.ids.filter((x) => x !== a.payload) : [...s.ids, a.payload]; } } });
export const { logout } = auth.actions; export const { add, dec, clear } = cart.actions; export const { toggle } = fav.actions;
const store = configureStore({ reducer: { auth: auth.reducer, cart: cart.reducer, fav: fav.reducer } });
store.subscribe(() => { const s = store.getState(); localStorage.setItem("cart", JSON.stringify(s.cart.items)); localStorage.setItem("fav", JSON.stringify(s.fav.ids)); });
export default store;
