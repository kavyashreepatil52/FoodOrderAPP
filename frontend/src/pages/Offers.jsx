import { useEffect, useState } from "react";
import { Box, Typography, Grid } from "@mui/material";
import api from "../api"; import DishCard from "../DishCard";
export default function Offers() {
  const [d, setD] = useState([]), [c, setC] = useState([]);
  useEffect(() => { api.get("/dishes/", { params: { offers: 1 } }).then((r) => setD(r.data)); api.get("/categories/").then((r) => setC(r.data)); }, []);
  const em = Object.fromEntries(c.map((x) => [x.id, x.emoji]));
  return (<Box><Typography variant="h4" mb={0.5}>Special offers & discounts</Typography>
    <Typography color="text.secondary" mb={3}>Limited-time deals. Prices already include the discount.</Typography>
    {!d.length && <Typography color="text.secondary">No offers right now. Check back soon.</Typography>}
    <Grid container spacing={2.5}>{d.map((x) => <Grid item xs={12} sm={6} lg={4} key={x.id}><DishCard d={x} emoji={em[x.category]} /></Grid>)}</Grid></Box>);
}
