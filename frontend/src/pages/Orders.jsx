import { useEffect, useRef, useState } from "react";
import { Box, Typography, Card, Stepper, Step, StepLabel, Chip } from "@mui/material";
import api from "../api";
const S = ["placed", "preparing", "ready", "delivered"];
export default function Orders() {
  const [orders, setOrders] = useState(null), t0 = useRef(0);
  useEffect(() => { const load = () => api.get("/orders/").then((r) => setOrders(r.data)).catch(() => {}); load(); const t = setInterval(load, 5000); return () => clearInterval(t); }, []);
  return (<Box maxWidth={760} mx="auto"><Typography variant="h4" mb={0.5}>My Orders</Typography><Typography color="text.secondary" mb={2}>Status updates automatically every few seconds.</Typography>
    {orders?.length === 0 && <Typography color="text.secondary">No orders yet. Your first order will show up here.</Typography>}
    {orders?.map((o) => (<Card key={o.id} sx={{ p: 2.5, mb: 2, border: "1px solid #F3E3C8" }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1 }}>
        <Typography fontWeight={700}>Order #{o.id} · Table {o.table}</Typography>
        <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}><Chip size="small" label={o.payment.toUpperCase()} /><Typography fontWeight={700} color="secondary">₹{Number(o.total)}</Typography></Box></Box>
      <Typography variant="body2" color="text.secondary" my={1}>{o.items.map((i) => `${i.qty}× ${i.name}`).join(", ")}</Typography>
      <Stepper activeStep={S.indexOf(o.status) + (o.status === "delivered" ? 1 : 0)} alternativeLabel>{S.map((s) => <Step key={s}><StepLabel sx={{ textTransform: "capitalize" }}>{s}</StepLabel></Step>)}</Stepper></Card>))}</Box>);
}
