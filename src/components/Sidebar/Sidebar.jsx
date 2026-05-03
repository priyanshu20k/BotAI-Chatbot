import { useContext } from "react";
import { ThemeContext } from "../../theme/ThemeContext";
import { Typography, Box, Stack, Button, useMediaQuery } from "@mui/material";
import { Link } from "react-router-dom";
import CloseIcon from "@mui/icons-material/Close";
import botImg from "../../assets/bot.png";
import editImg from "../../assets/edit.png";

export default function Sidebar({ setChat, closeMenu }) {
  const { mode } = useContext(ThemeContext);
  const isMobile = useMediaQuery("(max-width:800px)");

  return (
    <Box sx={{ height: '100%', bgcolor: mode === 'light' ? '#F9F1FF' : 'primary.dark' }}>
      {isMobile && (
        <Button
          endIcon={<CloseIcon />}
          sx={{
            width: 1,
            justifyContent: "flex-end",
            color: mode == "light" ? "primary.dark" : "text.primary",
            p: 2
          }}
          onClick={closeMenu}
        >
          Close
        </Button>
      )}

      <Link to={"/"} style={{ textDecoration: "none" }}>
        <Stack
          onClick={() => {
            setChat([]);
            closeMenu();
          }}
          sx={{
            bgcolor: mode === 'light' ? "#D7C7F4" : "primary.main",
            "&:hover ": {
              bgcolor: mode === 'light' ? "#C5B5E2" : "primary.bg",
            },
            cursor: 'pointer',
            mb: 2,
            borderRadius: '8px'
          }}
          direction={"row"}
          spacing={1}
          alignItems={"center"}
          justifyContent={"space-between"}
          py={1.5}
          px={{ xs: 2, md: 3 }}
        >
          <Stack direction="row" spacing={1} alignItems="center">
            <Box
              component="img"
              src={botImg}
              sx={{ width: 30, height: 30, borderRadius: '50%', objectFit: 'cover' }}
              onError={(e) => { e.target.style.display = 'none'; }}
            />
            <Typography
              variant={"heading"}
              fontSize={{ xs: 16, md: 18 }}
              color={"text.primary"}
              fontWeight={500}
            >
              New Chat
            </Typography>
          </Stack>

          <Box
            component="img"
            src={editImg}
            sx={{ width: 18, height: 18 }}
            onError={(e) => { e.target.style.display = 'none'; }}
          />
        </Stack>
      </Link>

      <Box px={{ xs: 2, md: 3 }}>
        <Link to={"/history"} style={{ textDecoration: 'none' }}>
          <Button 
            variant="contained" 
            sx={{ 
                width: 1, 
                borderRadius: '8px',
                bgcolor: mode === 'light' ? '#D7C7F4' : 'primary.main',
                color: 'text.primary',
                fontSize: '14px',
                textTransform: 'none',
                fontWeight: 600,
                py: 1,
                '&:hover': {
                    bgcolor: mode === 'light' ? '#C5B5E2' : 'primary.bg'
                }
            }} 
            onClick={closeMenu}
          >
            Past Conversations
          </Button>
        </Link>
      </Box>
    </Box>
  );
}
