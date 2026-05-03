import { Outlet } from "react-router-dom";
import { ThemeContext } from "./theme/ThemeContext";
// 1. FIXED: Added useState and useEffect to the React imports
import { useState, useEffect, useMemo } from "react"; 
import Sidebar from "./components/Sidebar/Sidebar";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { getThemePallete } from "./theme/ThemePallete";
// 2. FIXED: Correct Front-Door import for MUI
import { Grid2 as Grid } from "@mui/material"; 

function App() {
  const [mode, setMode] = useState(localStorage.getItem("theme") || "light");
  const [chat, setChat] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  // 3. FIXED: The theme is now correctly scoped inside the component
  const theme = useMemo(() => createTheme(getThemePallete(mode)), [mode]);

  useEffect(() => {
    localStorage.setItem("theme", mode);
    if (mode === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [mode]);

  return (
    <ThemeContext.Provider value={{ mode: mode, setMode: setMode }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />

        <Grid
          container
          sx={{
            background: "linear-gradient(rgba(215, 199, 244, 0.2), rgba(151, 133, 186, 0.2))",
            minHeight: "100vh",
          }}
        >
          {/* Sidebar Grid Item */}
          <Grid
            size={{ xs: 12, md: 2.5 }}
            sx={{
              bgcolor: "primary.light",
              "@media (max-width:800px)": {
                width: "70%",
                transform: menuOpen ? "translateX(0)" : "translateX(-100%)",
                transition: "transform 400ms ease",
              },
            }}
            position={{ xs: "fixed", md: "relative" }}
            height={"100vh"}
            zIndex={{ xs: 9999, md: 1 }}
            boxShadow={{ xs: menuOpen ? 10 : 0, md: 0 }}
          >
            <Sidebar setChat={setChat} closeMenu={() => setMenuOpen(false)} />
          </Grid>

          {/* Main Content Grid Item */}
          <Grid size={{ xs: 12, md: 9.5 }} sx={{ display: 'flex', flexDirection: 'column' }}>
            <Outlet
              context={{
                chat: chat,
                setChat: setChat,
                handleMobileMenu: setMenuOpen,
              }}
            />
          </Grid>
        </Grid>
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}

export default App;