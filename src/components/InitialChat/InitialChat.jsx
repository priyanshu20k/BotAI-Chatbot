// ADDED Avatar to the imports below

// ✅ Correct (Named imports only for MUI 9)
// This is the stable way for MUI v6 + React 19
import { Grid2 as Grid, Box, Typography, Stack, Avatar } from "@mui/material";
import icon from "../../assets/bot.png";
import Card from "./Card";


export default function InitialChat({ generateResponse }) {
  const initialData = [
    { heading: "Hi, what is the weather", subtext: "Get immediate AI generated response" },
    { heading: "Hi, what is my location", subtext: "Get immediate AI generated response" },
    { heading: "Hi, what is the temperature", subtext: "Get immediate AI generated response" },
    { heading: "Hi, how are you", subtext: "Get immediate AI generated response" },
  ];

  return (
    <Stack height={1} justifyContent={"center"} p={{ xs: 2, md: 3 }} sx={{ overflowY: 'auto' }}>
      <Stack alignItems={"center"} spacing={1} mb={6}>
        <Typography variant="h2" sx={{ fontWeight: 600, fontSize: { xs: 24, md: 32 }, color: 'black' }}>
            How Can I Help You Today?
        </Typography>
        <Avatar
          sx={{
            height: { xs: 60, md: 80 },
            width: { xs: 60, md: 80 },
            bgcolor: 'transparent',
            boxShadow: 'none'
          }}
        >
          <Box
            component="img"
            src={icon} // CHANGED: Use the imported 'icon' variable here
            sx={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }}
            onError={(e) => { 
                e.target.style.display = 'none';
                const parent = e.target.parentElement;
                if (parent && !parent.querySelector('.fallback-icon')) {
                    const iconFallback = document.createElement('div');
                    iconFallback.className = 'fallback-icon';
                    iconFallback.innerHTML = '<svg style="width: 60px; height: 60px; color: #9785BA;" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10s10-4.47 10-10S17.53 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8s8 3.59 8 8s-3.59 8-8 8zm-5-9h10v2H7z"/></svg>';
                    parent.appendChild(iconFallback);
                }
            }}
          />
        </Avatar>
      </Stack>
      <Grid container spacing={{ xs: 2, md: 3 }} sx={{ maxWidth: 1000, mx: 'auto', width: '100%' }}>
        {initialData.map((item) => (
          <Grid key={item.heading} size={{ xs: 12, md: 6 }}>
            <Card
              heading={item.heading}
              subtext={item.subtext}
              handleClick={generateResponse}
            />
          </Grid>
        ))}
      </Grid>
    </Stack>
  );
}