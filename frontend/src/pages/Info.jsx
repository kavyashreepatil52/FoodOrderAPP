import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Box, Typography, Grid, Card, TextField, Button } from "@mui/material";
import api from "../api"; import DishCard from "../DishCard";
export function Favs() {
  const ids = useSelector((s) => s.fav.ids), [d, setD] = useState([]), [c, setC] = useState([]);
  useEffect(() => { api.get("/dishes/").then((r) => setD(r.data)); api.get("/categories/").then((r) => setC(r.data)); }, []);
  const em = Object.fromEntries(c.map((x) => [x.id, x.emoji])), list = d.filter((x) => ids.includes(x.id));
  return (<Box><Typography variant="h4" mb={2}>Favourites</Typography>
    {!list.length && <Typography color="text.secondary">Tap the heart on any dish to save it here.</Typography>}
    <Grid container spacing={2.5}>{list.map((x) => <Grid item xs={12} sm={6} lg={4} key={x.id}><DishCard d={x} emoji={em[x.category]} /></Grid>)}</Grid></Box>);
}
export function About() {
  return (<Box maxWidth={820}><Typography variant="h4" mb={2}>About FoodOrderPro</Typography>
    <Typography mb={3}>FoodOrderPro replaces paper order books and scattered spreadsheets with one connected system for ordering, kitchen work and reporting. Customers order from any phone, the kitchen gets instant alerts, and owners see sales and stock at a glance.</Typography>
    <Grid container spacing={2}>{[["🍽️", "Easy ordering", "Browse the menu, add dishes and place orders in a few taps."], ["👨‍🍳", "Kitchen alerts", "Staff see new orders instantly and update their status."], ["📊", "Sales reports", "Owners track sales, top dishes and low stock."]].map(([e, t, x]) => (
      <Grid item xs={12} sm={4} key={t}><Card sx={{ p: 2.5, border: "1px solid #F3E3C8", height: "100%" }}><Typography fontSize={36}>{e}</Typography><Typography fontWeight={700}>{t}</Typography><Typography variant="body2" color="text.secondary">{x}</Typography></Card></Grid>))}</Grid></Box>);
}
export function Contact() {
  const [sent, setSent] = useState(false);
  return (<Box maxWidth={560}><Typography variant="h4" mb={2}>Contact us</Typography>
    <Box sx={{ display: "grid", gap: 2 }}><TextField label="Your name" /><TextField label="Email" /><TextField label="Message" multiline rows={4} />
      <Button variant="contained" size="large" onClick={() => setSent(true)}>{sent ? "Message sent. Thank you!" : "Send message"}</Button></Box></Box>);
}
