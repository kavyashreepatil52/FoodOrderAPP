import { useDispatch, useSelector } from "react-redux";
import { Box, Card, Typography, Button, Chip, IconButton } from "@mui/material";
import { Add, Remove, AccessTime, Favorite, FavoriteBorder } from "@mui/icons-material";
import { add, dec, toggle } from "./store"; import { Pic, Countdown } from "./ui";
export default function DishCard({ d, emoji }) {
  const dis = useDispatch(), q = useSelector((s) => s.cart.items.find((x) => x.id === d.id)?.qty || 0), fav = useSelector((s) => s.fav.ids.includes(d.id));
  const off = !d.available || d.stock < 1, price = Number(d.final_price ?? d.price), item = { id: d.id, name: d.name, price };
  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column", border: "1px solid #F3E3C8", opacity: off ? 0.6 : 1, position: "relative", transition: "box-shadow .2s, transform .2s", "&:hover": { boxShadow: "0 10px 28px rgba(217,119,6,.2)", transform: "translateY(-2px)" } }}>
      <IconButton aria-label="favourite" onClick={() => dis(toggle(d.id))} size="small" sx={{ position: "absolute", top: 10, right: 10, bgcolor: "#fff", zIndex: 1, "&:hover": { bgcolor: "#fff" } }}>{fav ? <Favorite color="error" /> : <FavoriteBorder />}</IconButton>
      {d.discount > 0 && <Chip label={`${d.discount}% OFF`} color="secondary" size="small" sx={{ position: "absolute", top: 10, left: 10, zIndex: 1, fontWeight: 700 }} />}
      <Pic src={d.image_url} name={d.name} emoji={emoji} />
      <Box sx={{ p: 2, flex: 1, display: "flex", flexDirection: "column" }}>
        <Typography fontWeight={700} lineHeight={1.25}>{d.name}</Typography>
        <Box sx={{ display: "flex", gap: 1, alignItems: "center", my: 0.8, flexWrap: "wrap" }}>
          <Chip size="small" label={d.is_veg ? "Veg" : "Non-Veg"} color={d.is_veg ? "success" : "error"} variant="outlined" />
          <Typography variant="caption" color="text.secondary" sx={{ display: "flex", alignItems: "center", gap: 0.3 }}><AccessTime sx={{ fontSize: 14 }} />{d.prep_time} mins · {d.spice} spice</Typography></Box>
        <Typography variant="body2" color="text.secondary" sx={{ flex: 1 }}>{d.description}</Typography>
        {d.discount > 0 && d.offer_ends && <Typography variant="caption" color="success.main" fontWeight={700} mt={1}><AccessTime sx={{ fontSize: 13, mr: 0.4, verticalAlign: "-2px" }} /><Countdown to={d.offer_ends} /></Typography>}
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 1.5 }}>
          <Box><Typography variant="h6" color="secondary" component="span">₹{price}</Typography>
            {d.discount > 0 && <Typography component="span" variant="body2" color="text.secondary" sx={{ ml: 1, textDecoration: "line-through" }}>₹{Number(d.price)}</Typography>}</Box>
          {off ? <Chip label="Unavailable" size="small" /> : q ? (
            <Box sx={{ display: "flex", alignItems: "center", bgcolor: "primary.main", borderRadius: 2, color: "#fff" }}>
              <IconButton color="inherit" size="small" onClick={() => dis(dec(d.id))}><Remove /></IconButton><b>{q}</b>
              <IconButton color="inherit" size="small" onClick={() => dis(add(item))}><Add /></IconButton></Box>
          ) : <Button variant="contained" startIcon={<Add />} onClick={() => dis(add(item))}>Add</Button>}
        </Box></Box></Card>);
}
