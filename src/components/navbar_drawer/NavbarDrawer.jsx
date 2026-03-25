"use client";

import * as React from "react";
import {
  AppBar, Box, Toolbar, IconButton, Typography,
  Menu, MenuItem, Container, Avatar, Button,
  Tooltip, Drawer, List, Divider, ListItem,
  ListItemButton, ListItemIcon, ListItemText
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import AnalyticsIcon from "@mui/icons-material/BarChart";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import AddIcon from "@mui/icons-material/Add";

import { account } from "@/lib/appwrite";
import { useRouter, useSearchParams } from "next/navigation";

import AddProductDrawer from "../shop_add_product/AddProductDrawer";
import { AddDoctor } from "../Add_doctor/AddDoctor";


const settings = ["Profile", "Logout"];

export default function NavbarDrawer() {
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [openAddProduct, setOpenAddProduct] = React.useState(false);
  const [openAddDoctor, setOpenAddDoctor] = React.useState(false);

  const router = useRouter();
  const params = useSearchParams();
  const currentTab = params.get("tab");

  const handleLogout = async () => {
    await account.deleteSession("current");
    router.push("/user/login");
  };

  const navigate = (tab) => {
    router.push(`/dashboard_shop${tab ? `?tab=${tab}` : ""}`);
  };

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  // 🔥 Sidebar Items
  const drawerItems = [
    { text: "Products", icon: <DashboardIcon />, tab: "" },
    { text: "Analytics", icon: <AnalyticsIcon />, tab: "analytics" },
    { text: "Doctors", icon: <LocalHospitalIcon />, tab: "doctors" },
    { text: "Add Doctors", icon: <AddIcon />, action: "addDoctor" },
  ];

  const DrawerList = (
    <Box
      sx={{
        width: 260,
        height: "100%",
        background: "linear-gradient(to bottom, #0f0f0f, #1a1a1a)",
        color: "white",
      }}
    >
      <Typography sx={{ p: 2, fontWeight: "bold" }}>
        Dashboard
      </Typography>

      <Divider sx={{ borderColor: "rgba(255,255,255,0.1)" }} />

      <List>
        {drawerItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              onClick={() => {
                if (item.action === "addDoctor") {
                  setOpenAddDoctor(true);
                } else {
                  navigate(item.tab);
                }
                setDrawerOpen(false);
              }}
              sx={{
                mx: 1,
                borderRadius: "10px",
                background:
                  currentTab === item.tab ||
                  (!currentTab && item.tab === "")
                    ? "rgba(255,255,255,0.1)"
                    : "transparent",
                "&:hover": {
                  background: "rgba(255,255,255,0.08)",
                },
              }}
            >
              <ListItemIcon sx={{ color: "#aaa" }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      {/* 🔥 FIXED NAVBAR */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          backdropFilter: "blur(12px)",
          background: "rgba(15,15,15,0.7)",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          boxShadow: "0 4px 30px rgba(0,0,0,0.3)"
        }}
      >
        <Container maxWidth="xl">
          <Toolbar sx={{ minHeight: "70px" }}>
            {/* Menu */}
            <IconButton color="inherit" onClick={toggleDrawer(true)}>
              <MenuIcon />
            </IconButton>

            {/* Title */}
            <Typography
              sx={{
                flexGrow: 1,
                fontWeight: "bold",
                background: "linear-gradient(90deg,#6c63ff,#9f7fff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              SHOP OWNER DASHBOARD
            </Typography>

            {/* 🔥 NAV BUTTONS */}
            <Button
              sx={{ color: currentTab === null ? "#fff" : "#aaa" }}
              onClick={() => navigate("")}
            >
              Products
            </Button>

            <Button
              sx={{ color: currentTab === "analytics" ? "#fff" : "#aaa" }}
              onClick={() => navigate("analytics")}
            >
              Analytics
            </Button>

            <Button
              sx={{ color: currentTab === "doctors" ? "#fff" : "#aaa" }}
              onClick={() => navigate("doctors")}
            >
              Doctors
            </Button>

            <Button
              sx={{ color: "white" }}
              onClick={() => setOpenAddProduct(true)}
            >
              Add Product
            </Button>

            {/* Profile */}
            <Tooltip title="Account settings">
              <IconButton onClick={(e) => setAnchorElUser(e.currentTarget)}>
                <Avatar />
              </IconButton>
            </Tooltip>

            <Menu
              anchorEl={anchorElUser}
              open={Boolean(anchorElUser)}
              onClose={() => setAnchorElUser(null)}
            >
              {settings.map((setting) => (
                <MenuItem
                  key={setting}
                  onClick={() => {
                    setAnchorElUser(null);
                    if (setting === "Logout") handleLogout();
                  }}
                >
                  {setting}
                </MenuItem>
              ))}
            </Menu>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Drawer */}
      <Drawer open={drawerOpen} onClose={toggleDrawer(false)}>
        {DrawerList}
      </Drawer>

      {/* Modals */}
      <AddProductDrawer open={openAddProduct} setOpen={setOpenAddProduct} />
      <AddDoctor open={openAddDoctor} setOpen={setOpenAddDoctor} />
    </>
  );
}