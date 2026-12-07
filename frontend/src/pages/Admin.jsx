import { useEffect, useState } from "react";
import { Box, Typography, Card, Grid, Tabs, Tab, Table, TableHead, TableRow, TableCell, TableBody, Switch, IconButton, TextField, Button, MenuItem, Chip } from "@mui/material";
import { Delete } from "@mui/icons-material";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import api from "../api";
const Stat = ({ l, v }) => <Card sx={{ p: 2.5, border: "1px solid #F3E3C8" }}><Typography variant="body2" color="text.secondary">{l}</Typography><Typography variant="h5">{v}</Typography></Card>;
export default function Admin() {
  const [tab, setTab] = useState(0), [rep, setRep] = useState(null), [dishes, setDishes] = useState([]), [cats, setCats] = useState([]);
  const [n, setN] = useState({ name: "", price: "", category: "", description: "", image_url: "" });
  const load = () => { api.get("/reports/").then((r) => setRep(r.data)); api.get("/dishes/").then((r) => setDishes(r.data)); api.get("/categories/").then((r) => setCats(r.data)); };
  useEffect(() => { load(); }, []);
  const patch = (id, b) => api.patch(`/dishes/${id}/`, b).then(load);
  const create = () => api.post("/dishes/", { ...n, description: n.description || n.name }).then(() => { setN({ ...n, name: "", price: "", description: "", image_url: "" }); load(); });
  return (<Box><Typography variant="h4" mb={2}>Admin dashboard</Typography>
    <Tabs value={tab} onChange={(_, v) => setTab(v)} variant="scrollable" sx={{ mb: 3 }}><Tab label="Sales report" /><Tab label="Menu & offers" /><Tab label="Inventory" /></Tabs>
    {tab === 0 && rep && <Box>
      <Grid container spacing={2} mb={3}><Grid item xs={12} sm={4}><Stat l="Total sales" v={`₹${Number(rep.total_sales)}`} /></Grid>
        <Grid item xs={6} sm={4}><Stat l="Orders" v={rep.total_orders} /></Grid><Grid item xs={6} sm={4}><Stat l="In progress" v={rep.pending} /></Grid></Grid>
      <Card sx={{ p: 2, border: "1px solid #F3E3C8", mb: 3 }}><Typography fontWeight={700} mb={1}>Sales, last 7 days</Typography>
        {rep.daily.length ? <ResponsiveContainer width="100%" height={240}><BarChart data={rep.daily}><XAxis dataKey="day" /><YAxis /><Tooltip /><Bar dataKey="sales" fill="#D97706" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer> : <Typography color="text.secondary">No orders yet. Place an order as a customer to see data here.</Typography>}</Card>
      <Grid container spacing={2}><Grid item xs={12} md={6}><Card sx={{ p: 2, border: "1px solid #F3E3C8" }}><Typography fontWeight={700} mb={1}>Top dishes</Typography>
        {rep.top_dishes.map((t) => <Typography key={t.name}>{t.name}: {t.qty} sold</Typography>)}{!rep.top_dishes.length && <Typography color="text.secondary">No orders yet.</Typography>}</Card></Grid>
        <Grid item xs={12} md={6}><Card sx={{ p: 2, border: "1px solid #F3E3C8" }}><Typography fontWeight={700} mb={1}>Orders by status</Typography>
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>{rep.by_status.map((s) => <Chip key={s.status} label={`${s.status}: ${s.n}`} />)}</Box></Card></Grid></Grid></Box>}
    {tab === 1 && <Box>
      <Card sx={{ p: 2, mb: 2, display: "flex", gap: 1.5, flexWrap: "wrap", border: "1px solid #F3E3C8" }}>
        <TextField size="small" label="Dish name" value={n.name} onChange={(e) => setN({ ...n, name: e.target.value })} />
        <TextField size="small" label="Price ₹" type="number" sx={{ width: 100 }} value={n.price} onChange={(e) => setN({ ...n, price: e.target.value })} />
        <TextField select size="small" label="Category" sx={{ minWidth: 170 }} value={n.category} onChange={(e) => setN({ ...n, category: e.target.value })}>{cats.map((c) => <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>)}</TextField>
        <TextField size="small" label="Description" value={n.description} onChange={(e) => setN({ ...n, description: e.target.value })} />
        <TextField size="small" label="Photo link (optional)" value={n.image_url} onChange={(e) => setN({ ...n, image_url: e.target.value })} />
        <Button variant="contained" disabled={!n.name || !n.price || !n.category} onClick={create}>Add dish</Button></Card>
      <Box sx={{ overflowX: "auto" }}><Table size="small"><TableHead><TableRow><TableCell>Dish</TableCell><TableCell>Price</TableCell><TableCell>Available</TableCell><TableCell>Offer %</TableCell><TableCell>Photo link</TableCell><TableCell /></TableRow></TableHead>
        <TableBody>{dishes.map((d) => <TableRow key={d.id}><TableCell>{d.name}</TableCell><TableCell>₹{Number(d.price)}</TableCell>
          <TableCell><Switch checked={d.available} onChange={(e) => patch(d.id, { available: e.target.checked })} /></TableCell>
          <TableCell><TextField size="small" type="number" sx={{ width: 80 }} defaultValue={d.discount} onBlur={(e) => +e.target.value !== d.discount && patch(d.id, { discount: +e.target.value, offer_ends: +e.target.value ? new Date(Date.now() + 7 * 864e5).toISOString() : null })} /></TableCell>
          <TableCell><TextField size="small" sx={{ minWidth: 200 }} defaultValue={d.image_url} onBlur={(e) => e.target.value !== d.image_url && patch(d.id, { image_url: e.target.value })} /></TableCell>
          <TableCell><IconButton aria-label="delete" onClick={() => api.delete(`/dishes/${d.id}/`).then(load)}><Delete /></IconButton></TableCell></TableRow>)}</TableBody></Table></Box></Box>}
    {tab === 2 && <Box>{rep?.low_stock.length > 0 && <Typography color="error" mb={2}>Low stock: {rep.low_stock.map((x) => `${x.name} (${x.stock})`).join(", ")}</Typography>}
      <Box sx={{ overflowX: "auto" }}><Table size="small"><TableHead><TableRow><TableCell>Dish</TableCell><TableCell>Stock</TableCell></TableRow></TableHead>
        <TableBody>{dishes.map((d) => <TableRow key={d.id}><TableCell>{d.name}</TableCell><TableCell>
          <TextField size="small" type="number" sx={{ width: 100 }} defaultValue={d.stock} onBlur={(e) => +e.target.value !== d.stock && patch(d.id, { stock: +e.target.value })} /></TableCell></TableRow>)}</TableBody></Table></Box></Box>}
  </Box>);
}
