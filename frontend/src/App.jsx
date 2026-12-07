import { useEffect, useState } from "react";
import { Routes, Route, NavLink, Navigate, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Box, AppBar, Toolbar, IconButton, Badge, Button, Typography, useMediaQuery, BottomNavigation, BottomNavigationAction, Paper, Drawer, List, ListItemButton, ListItemText, Menu, MenuItem, Avatar } from "@mui/material";
import { Home as HomeI, Restaurant, LocalOffer, ShoppingBag, Favorite, Menu as MenuI, Chat, ReceiptLong, Person } from "@mui/icons-material";
import { loadMe, logout } from "./store"; import Bell from "./Bell";
import Home from "./pages/Home"; import MenuPage from "./pages/Menu"; import Offers from "./pages/Offers"; import Cart from "./pages/Cart";
import Orders from "./pages/Orders"; import Login from "./pages/Login"; import Kitchen from "./pages/Kitchen"; import Admin from "./pages/Admin"; import { Favs, About, Contact } from "./pages/Info";
function Guard({ roles, children }) {
  const { user, ready } = useSelector((s) => s.auth);
  if (!ready) return null; if (!user) return <Navigate to="/login" />;
  return roles.includes(user.role) ? children : <Navigate to="/" />;
}
const Logo = ({ onClick }) => (<Box onClick={onClick} sx={{ display: "flex", alignItems: "center", gap: 1.2, cursor: "pointer" }}>
  <Box sx={{ bgcolor: "primary.main", color: "#fff", width: 40, height: 40, borderRadius: 2.5, display: "grid", placeItems: "center", fontSize: 22 }}>🍽️</Box>
  <Box><Typography variant="h6" lineHeight={1}>Food<span style={{ color: "#D97706" }}>OrderPro</span></Typography><Typography variant="caption" color="text.secondary">Online food ordering</Typography></Box></Box>);
export default function App() {
  const d = useDispatch(), nav = useNavigate(), { pathname } = useLocation(), [drawer, setDrawer] = useState(false), [menu, setMenu] = useState(null);
  const desktop = useMediaQuery((t) => t.breakpoints.up("md")), { user } = useSelector((s) => s.auth);
  const count = useSelector((s) => s.cart.items.reduce((a, b) => a + b.qty, 0)), favs = useSelector((s) => s.fav.ids.length);
  useEffect(() => { d(loadMe()); }, [d]);
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  const links = [["/", "Home"], ["/menu", "Menu"], ["/offers", "Offers"], ...(user?.role === "customer" ? [["/orders", "My Orders"]] : []),
    ...(user && user.role !== "customer" ? [["/kitchen", "Kitchen"]] : []), ...(user?.role === "admin" ? [["/admin", "Admin"]] : []), ["/about", "About"], ["/contact", "Contact"]];
  return (
    <Box sx={{ minHeight: "100vh", pb: { xs: 9, md: 0 } }}>
      <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: "1px solid #F3E3C8", bgcolor: "rgba(255,249,240,.92)", backdropFilter: "blur(10px)" }}>
        <Toolbar sx={{ maxWidth: 1240, width: "100%", mx: "auto", gap: 1 }}>
          {!desktop && <IconButton onClick={() => setDrawer(true)} aria-label="menu"><MenuI /></IconButton>}
          <Logo onClick={() => nav("/")} />
          {desktop && <Box sx={{ display: "flex", gap: 0.5, ml: 3 }}>{links.map(([to, l]) => (
            <Button key={to} component={NavLink} to={to} end={to === "/"} sx={{ color: "text.primary", borderRadius: 0, borderBottom: "2px solid transparent", "&.active": { color: "primary.main", borderBottomColor: "primary.main" } }}>{l}</Button>))}</Box>}
          <Box sx={{ flex: 1 }} />
          <IconButton onClick={() => nav("/favourites")} aria-label="favourites"><Badge badgeContent={favs} color="error"><Favorite sx={{ color: favs ? "#e53935" : "inherit" }} /></Badge></IconButton>
          {user && <Bell uid={user.id} />}
          {desktop && (user ? (<><IconButton onClick={(e) => setMenu(e.currentTarget)}><Avatar sx={{ width: 34, height: 34, bgcolor: "primary.main" }}>{user.username[0].toUpperCase()}</Avatar></IconButton>
            <Menu anchorEl={menu} open={!!menu} onClose={() => setMenu(null)}><MenuItem disabled>{user.username} · {user.role}</MenuItem>
              <MenuItem onClick={() => { setMenu(null); d(logout()); nav("/"); }}>Sign out</MenuItem></Menu></>) : <Button onClick={() => nav("/login")}>Sign in</Button>)}
          <Button variant="contained" startIcon={<Badge badgeContent={count} color="secondary"><ShoppingBag /></Badge>} onClick={() => nav("/cart")} sx={{ ml: 1 }}>My Order</Button>
        </Toolbar></AppBar>
      <Drawer open={drawer} onClose={() => setDrawer(false)}><Box sx={{ width: 260, p: 2, bgcolor: "#FFF3DC", height: "100%" }}>
        <Logo onClick={() => { nav("/"); setDrawer(false); }} />
        <List sx={{ mt: 2 }}>{links.map(([to, l]) => <ListItemButton key={to} selected={pathname === to} onClick={() => { nav(to); setDrawer(false); }} sx={{ borderRadius: 3 }}><ListItemText primary={l} /></ListItemButton>)}</List>
        {user ? <Button fullWidth onClick={() => { d(logout()); setDrawer(false); nav("/"); }}>Sign out ({user.username})</Button> : <Button fullWidth variant="contained" onClick={() => { nav("/login"); setDrawer(false); }}>Sign in</Button>}</Box></Drawer>
      <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 1240, mx: "auto", minHeight: "70vh" }}>
        <Routes>
          <Route path="/" element={<Home />} /><Route path="/menu" element={<MenuPage />} /><Route path="/offers" element={<Offers />} /><Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} /><Route path="/favourites" element={<Favs />} /><Route path="/about" element={<About />} /><Route path="/contact" element={<Contact />} />
          <Route path="/orders" element={<Guard roles={["customer"]}><Orders /></Guard>} />
          <Route path="/kitchen" element={<Guard roles={["kitchen", "admin"]}><Kitchen /></Guard>} />
          <Route path="/admin" element={<Guard roles={["admin"]}><Admin /></Guard>} />
          <Route path="*" element={<Navigate to="/" />} /></Routes></Box>
      <Box component="footer" sx={{ textAlign: "center", py: 3, color: "text.secondary", fontSize: 14 }}>© FoodOrderPro · React · Django · PostgreSQL</Box>
      <IconButton aria-label="contact us" onClick={() => nav("/contact")} sx={{ position: "fixed", right: 20, bottom: { xs: 80, md: 24 }, bgcolor: "primary.main", color: "#fff", zIndex: 30, width: 56, height: 56, boxShadow: 4, "&:hover": { bgcolor: "primary.dark" } }}><Chat /></IconButton>
      {!desktop && <Paper sx={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 20, pb: "env(safe-area-inset-bottom)" }} elevation={8}>
        <BottomNavigation showLabels value={["/", "/menu", "/offers", "/orders", "/login"].includes(pathname) ? pathname : false}>
          <BottomNavigationAction value="/" label="Home" icon={<HomeI />} onClick={() => nav("/")} />
          <BottomNavigationAction value="/menu" label="Menu" icon={<Restaurant />} onClick={() => nav("/menu")} />
          <BottomNavigationAction value="/offers" label="Offers" icon={<LocalOffer />} onClick={() => nav("/offers")} />
          {user?.role === "customer" ? <BottomNavigationAction value="/orders" label="Orders" icon={<ReceiptLong />} onClick={() => nav("/orders")} />
            : <BottomNavigationAction value="/login" label={user ? user.role : "Sign in"} icon={<Person />} onClick={() => nav(user?.role === "admin" ? "/admin" : user ? "/kitchen" : "/login")} />}
        </BottomNavigation></Paper>}
    </Box>);
}
