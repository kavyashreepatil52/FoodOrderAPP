import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Box, Typography, Button, TextField, Card, IconButton, Alert, MenuItem } from "@mui/material";
import { Add, Remove } from "@mui/icons-material";
import api, { err } from "../api"; import { add, dec, clear } from "../store";
export default function Cart() {
  const items = useSelector((s) => s.cart.items), user = useSelector((s) => s.auth.user), d = useDispatch(), nav = useNavigate();
  const [table, setTable] = useState("T-01"), [note, setNote] = useState(""), [payment, setPayment] = useState("cash"), [e, setE] = useState(""), [busy, setBusy] = useState(false);
  const total = items.reduce((a, b) => a + b.price * b.qty, 0);
  const place = async () => {
    if (!user) return nav("/login"); setBusy(true); setE("");
    try { await api.post("/orders/", { table, note, payment, items: items.map((i) => ({ dish: i.id, qty: i.qty })) }); d(clear()); nav("/orders"); }
    catch (x) { setE(err(x)); } setBusy(false);
  };
  if (!items.length) return <Box textAlign="center" py={8}><Typography variant="h5">Your order is empty</Typography><Typography color="text.secondary" mt={1}>Add a few dishes from the menu to get started.</Typography>
    <Button sx={{ mt: 2 }} variant="contained" onClick={() => nav("/menu")}>Browse the menu</Button></Box>;
  return (<Box maxWidth={680} mx="auto"><Typography variant="h4" mb={2}>My Order</Typography>
    {items.map((i) => (<Card key={i.id} sx={{ p: 2, mb: 1.5, display: "flex", alignItems: "center", border: "1px solid #F3E3C8" }}>
      <Box flex={1}><Typography fontWeight={700}>{i.name}</Typography><Typography variant="body2" color="text.secondary">₹{i.price} each</Typography></Box>
      <IconButton onClick={() => d(dec(i.id))}><Remove /></IconButton><b>{i.qty}</b><IconButton onClick={() => d(add(i))}><Add /></IconButton>
      <Typography width={80} textAlign="right" fontWeight={700}>₹{(i.price * i.qty).toFixed(0)}</Typography></Card>))}
    <Box sx={{ display: "flex", gap: 1.5, my: 2, flexWrap: "wrap" }}>
      <TextField label="Table" size="small" value={table} onChange={(x) => setTable(x.target.value)} sx={{ width: 110, bgcolor: "#fff" }} />
      <TextField select label="Payment" size="small" value={payment} onChange={(x) => setPayment(x.target.value)} sx={{ width: 150, bgcolor: "#fff" }}>
        <MenuItem value="cash">Cash at table</MenuItem><MenuItem value="upi">UPI</MenuItem><MenuItem value="card">Card</MenuItem></TextField>
      <TextField label="Note for kitchen" size="small" value={note} onChange={(x) => setNote(x.target.value)} sx={{ flex: "1 1 200px", bgcolor: "#fff" }} /></Box>
    {e && <Alert severity="error" sx={{ mb: 2 }}>{e}</Alert>}
    <Button fullWidth size="large" variant="contained" disabled={busy} onClick={place}>{user ? `Place order · ₹${total.toFixed(0)}` : "Sign in to place order"}</Button></Box>);
}
