import { useEffect, useState } from "react";
import { Box, Typography, Card, Button, Grid, Chip } from "@mui/material";
import api from "../api";
const COLS = [["placed", "New orders", "preparing", "Start cooking"], ["preparing", "Preparing", "ready", "Mark ready"], ["ready", "Ready to serve", "delivered", "Mark delivered"]];
export default function Kitchen() {
  const [orders, setOrders] = useState([]);
  const load = () => api.get("/orders/", { params: { status: "placed,preparing,ready" } }).then((r) => setOrders(r.data)).catch(() => {});
  useEffect(() => { load(); const t = setInterval(load, 4000); return () => clearInterval(t); }, []);
  const move = (id, status) => api.post(`/orders/${id}/set_status/`, { status }).then(load);
  return (<Box><Typography variant="h4" mb={0.5}>Kitchen board</Typography><Typography color="text.secondary" mb={2}>New orders appear here with an alert. Customers are notified on every status change.</Typography>
    <Grid container spacing={2}>{COLS.map(([k, label, next, cta]) => (<Grid item xs={12} md={4} key={k}>
      <Typography fontWeight={700} mb={1}>{label} <Chip size="small" label={orders.filter((o) => o.status === k).length} /></Typography>
      {orders.filter((o) => o.status === k).map((o) => (<Card key={o.id} sx={{ p: 2, mb: 1.5, border: "1px solid #F3E3C8" }}>
        <Typography fontWeight={700}>#{o.id} · Table {o.table} <Typography component="span" variant="caption" color="text.secondary">({o.customer})</Typography></Typography>
        {o.items.map((i) => <Typography key={i.name} variant="body2">{i.qty}× {i.name}</Typography>)}
        {o.note && <Typography variant="caption" color="error">Note: {o.note}</Typography>}
        <Button fullWidth size="small" variant="contained" sx={{ mt: 1.5 }} onClick={() => move(o.id, next)}>{cta}</Button></Card>))}</Grid>))}</Grid></Box>);
}
