import { useEffect, useState } from "react";
import { Box, Grid, Card, Typography, Button, TextField, Chip, ToggleButton, ToggleButtonGroup, MenuItem, InputAdornment, Skeleton, Alert } from "@mui/material";
import { Search } from "@mui/icons-material";
import api from "../api"; import DishCard from "../DishCard"; import { Pic } from "../ui";
export default function MenuPage() {
  const [cats, setCats] = useState([]), [dishes, setDishes] = useState(null), [err, setErr] = useState(""), [tick, setTick] = useState(0);
  const [f, setF] = useState({ q: "", category: "", veg: "", sort: "" });
  useEffect(() => { api.get("/categories/").then((r) => setCats(r.data)).catch(() => {}); }, [tick]);
  useEffect(() => { const t = setTimeout(() => api.get("/dishes/", { params: f }).then((r) => { setDishes(r.data); setErr(""); }).catch(() => setErr("Can't reach the server. Make sure the backend is running.")), 250); return () => clearTimeout(t); }, [f, tick]);
  const em = Object.fromEntries(cats.map((c) => [c.id, c.emoji])), all = [{ id: "", name: "All Dishes", emoji: "🍽️" }, ...cats];
  return (<Box><Typography variant="h4" mb={2}>Menu</Typography>
    <Grid container spacing={3}>
      <Grid item md={3} sx={{ display: { xs: "none", md: "block" } }}><Card sx={{ p: 1.5, border: "1px solid #F3E3C8", position: "sticky", top: 84, maxHeight: "calc(100vh - 110px)", overflowY: "auto" }}>
        <Typography variant="h6" px={1} mb={1}>Categories</Typography>
        {all.map((c) => (<Box key={c.id} onClick={() => setF({ ...f, category: c.id })} sx={{ display: "flex", alignItems: "center", gap: 1.5, p: 1, borderRadius: 3, cursor: "pointer", mb: 0.5, bgcolor: f.category === c.id ? "primary.main" : "transparent", color: f.category === c.id ? "#fff" : "inherit", "&:hover": { bgcolor: f.category === c.id ? "primary.main" : "#FFF3DC" } }}>
          <Pic src={c.image_url} name={c.name} emoji={c.emoji} round size={44} /><Typography fontWeight={600} variant="body2">{c.name}</Typography></Box>))}</Card></Grid>
      <Grid item xs={12} md={9}>
        <Box sx={{ display: { xs: "flex", md: "none" }, gap: 1, overflowX: "auto", pb: 1, mb: 2 }}>{all.map((c) => <Chip key={c.id} label={`${c.emoji} ${c.name}`} color={f.category === c.id ? "primary" : "default"} onClick={() => setF({ ...f, category: c.id })} />)}</Box>
        <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", mb: 2 }}>
          <TextField size="small" placeholder="Search dishes…" value={f.q} onChange={(e) => setF({ ...f, q: e.target.value })} sx={{ flex: "1 1 220px", bgcolor: "#fff" }} InputProps={{ startAdornment: <InputAdornment position="start"><Search /></InputAdornment> }} />
          <ToggleButtonGroup size="small" exclusive value={f.veg} onChange={(_, v) => setF({ ...f, veg: v ?? "" })}><ToggleButton value="">All</ToggleButton><ToggleButton value="true">Veg</ToggleButton><ToggleButton value="false">Non-Veg</ToggleButton></ToggleButtonGroup>
          <TextField select size="small" value={f.sort} onChange={(e) => setF({ ...f, sort: e.target.value })} sx={{ minWidth: 160, bgcolor: "#fff" }} SelectProps={{ displayEmpty: true }}><MenuItem value="">Relevance</MenuItem><MenuItem value="price_asc">Price: low to high</MenuItem><MenuItem value="price_desc">Price: high to low</MenuItem></TextField></Box>
        {dishes && <Typography variant="body2" color="text.secondary" mb={2}>Showing {dishes.length} dishes</Typography>}
        <Grid container spacing={2.5}>
          {err ? <Grid item xs={12}><Alert severity="error" action={<Button color="inherit" onClick={() => setTick(tick + 1)}>Retry</Button>}>{err}</Alert></Grid>
            : dishes === null ? [1, 2, 3].map((i) => <Grid item xs={12} sm={6} lg={4} key={i}><Skeleton variant="rounded" height={360} /></Grid>)
            : dishes.length === 0 ? <Grid item xs={12}><Typography color="text.secondary">No dishes match. Try clearing a filter.</Typography></Grid>
            : dishes.map((d) => <Grid item xs={12} sm={6} lg={4} key={d.id}><DishCard d={d} emoji={em[d.category]} /></Grid>)}</Grid>
      </Grid></Grid></Box>);
}
