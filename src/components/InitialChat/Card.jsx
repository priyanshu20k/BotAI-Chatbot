import { Typography, Stack } from "@mui/material";
import { useContext } from "react";
import { ThemeContext } from "../../theme/ThemeContext";

export default function Card({ heading, subtext, handleClick }) {
  const { mode } = useContext(ThemeContext);
  return (
    <Stack
      bgcolor={mode === 'light' ? 'white' : 'primary.light'}
      p={{ xs: 2, md: 3 }}
      borderRadius={2}
      boxShadow={"rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px"}
      direction={"column"}
      spacing={1}
      sx={{
        cursor: "pointer",
        "&:hover": {
          bgcolor: mode === 'light' ? "primary.bglight" : "primary.bg",
        },
        transition: "all 200ms ease",
      }}
      onClick={() => handleClick(heading)}
    >
      <Typography
        variant="heading"
        fontWeight={700}
        fontSize={{ xs: 16, md: 20 }}
      >
        {heading}
      </Typography>
      <Typography color={"text.secondary"} fontSize={{ xs: 12, md: 14 }}>
        {subtext}
      </Typography>
    </Stack>
  );
}
