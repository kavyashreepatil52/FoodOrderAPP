import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography, Button, Grid, Card } from "@mui/material";
import { ArrowForward, Restaurant, DeliveryDining, NotificationsActive, VerifiedUser } from "@mui/icons-material";
import api from "../api"; import DishCard from "../DishCard"; import { Pic } from "../ui";
export default function Home() {
  const nav = useNavigate(), [cats, setCats] = useState([]), [dishes, setDishes] = useState([]);
  useEffect(() => { api.get("/categories/").then((r) => setCats(r.data)).catch(() => {}); api.get("/dishes/").then((r) => setDishes(r.data)).catch(() => {}); }, []);
  const em = Object.fromEntries(cats.map((c) => [c.id, c.emoji])), offers = dishes.filter((d) => d.discount > 0).slice(0, 3);
  const section = (t, link, list) => list.length > 0 && (<Box mb={6}><Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}><Typography variant="h4">{t}</Typography>
    <Button endIcon={<ArrowForward />} onClick={() => nav(link)}>View all</Button></Box>
    <Grid container spacing={2.5}>{list.map((d) => <Grid item xs={12} sm={6} lg={4} key={d.id}><DishCard d={d} emoji={em[d.category]} /></Grid>)}</Grid></Box>);
  return (<Box>
    <Box sx={{ borderRadius: 6, p: { xs: 3, md: 8 }, color: "#fff", mb: 4, minHeight: { xs: 320, md: 440 }, display: "flex", flexDirection: "column", justifyContent: "center",
      background: "linear-gradient(90deg,rgba(20,10,0,.9),rgba(20,10,0,.35)), url(https://loremflickr.com/1400/600/biryani?lock=77) center/cover, linear-gradient(110deg,#1c0f05,#7C2D12 70%,#D97706)" }}>
      <Typography variant="h3" sx={{ fontSize: { xs: 36, md: 62 }, maxWidth: 680, lineHeight: 1.1 }}>Order delicious food online</Typography>
      <Typography sx={{ my: 2.5, maxWidth: 500, opacity: 0.93, fontSize: 18 }}>Discover great flavours, order in a few taps and follow your order from the kitchen to your table.</Typography>
      <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
        <Button size="large" variant="contained" endIcon={<ArrowForward />} onClick={() => nav("/menu")}>Explore menu</Button>
        <Button size="large" sx={{ bgcolor: "#fff", color: "#000", "&:hover": { bgcolor: "#eee" } }} onClick={() => nav("/offers")}>See offers</Button></Box></Box>
    <Card sx={{ p: 2.5, mb: 5, border: "1px solid #F3E3C8" }}><Grid container spacing={2}>
      {[[Restaurant, "60+ fresh dishes"], [DeliveryDining, "Live order tracking"], [NotificationsActive, "Instant kitchen alerts"], [VerifiedUser, "Secure sign-in"]].map(([I, t]) => (
        <Grid item xs={6} md={3} key={t}><Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}><Box sx={{ bgcolor: "#FFF3DC", color: "primary.main", p: 1.2, borderRadius: 3, display: "flex" }}><I /></Box><Typography fontWeight={600}>{t}</Typography></Box></Grid>))}</Grid></Card>
    <Typography variant="h4" mb={2}>What's on your mind?</Typography>
    <Box sx={{ display: "flex", gap: 3, overflowX: "auto", pb: 2, mb: 5 }}>
      {cats.map((c) => (<Box key={c.id} onClick={() => nav("/menu")} sx={{ textAlign: "center", cursor: "pointer", minWidth: 112 }}>
        <Pic src={c.image_url} name={c.name} emoji={c.emoji} round size={104} /><Typography variant="body2" mt={1} fontWeight={600}>{c.name}</Typography></Box>))}</Box>
    {section("Special offers & discounts", "/offers", offers)}
    {section("Popular dishes", "/menu", dishes.slice(0, 6))}
  </Box>);
}
