import { Box, Stack, Typography, IconButton, Rating, Avatar } from "@mui/material";
import ThumbUpOffAltIcon from "@mui/icons-material/ThumbUpOffAlt";
import ThumbDownOffAltIcon from "@mui/icons-material/ThumbDownOffAlt";
import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";
import { useEffect, useState } from "react";
import { format } from "date-fns";
import botImg from "../../assets/bot.png";
import personImg from "../../assets/person.png";

export default function ChatCard({
  details,
  showFeedbackModal,
  updateChat,
  setSelectedChatId,
  readOnly = false,
}) {
  const [isRating, setIsRating] = useState(false);
  const [rating, setRating] = useState(0);

  useEffect(() => {
    if (isRating) {
      updateChat((prev) =>
        prev.map((item) => {
          if (item.id == details.id) {
            return { ...item, rating: rating || 0 };
          } else {
            return { ...item };
          }
        })
      );
    }
  }, [rating, details.id, isRating, updateChat]);

  return (
    <Stack
      p={{ xs: 1, md: 2 }}
      boxShadow={"0 0 4px rgba(0,0,0,0.1)"}
      borderRadius={1}
      direction={"row"}
      spacing={{ xs: 1, md: 3 }}
      sx={{
        "&:hover .feedback-btns": {
          visibility: "visible",
          opacity: 1,
        },
      }}
      bgcolor={readOnly ? "primary.main" : "primary.light"}
    >
      <Avatar
        sx={{
          height: { xs: 30, md: 68 },
          width: { xs: 30, md: 68 },
          bgcolor: 'transparent',
          boxShadow: 1
        }}
      >
        <Box
          component="img"
          src={details.type === "AI" ? botImg : personImg}
          sx={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }}
          onError={(e) => { 
                e.target.style.display = 'none';
                const parent = e.target.parentElement;
                if (parent && !parent.querySelector('.fallback-icon')) {
                    const icon = document.createElement('div');
                    icon.className = 'fallback-icon';
                    icon.style.display = 'flex';
                    icon.style.alignItems = 'center';
                    icon.style.justifyContent = 'center';
                    icon.style.width = '100%';
                    icon.style.height = '100%';
                    icon.style.backgroundColor = details.type === "AI" ? "#9785BA" : "#fb8c00";
                    icon.innerHTML = details.type === "AI" 
                        ? '<svg style="width: 30px; height: 30px; color: white;" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10s10-4.47 10-10S17.53 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8s8 3.59 8 8s-3.59 8-8 8zm-5-9h10v2H7z"/></svg>'
                        : '<svg style="width: 30px; height: 30px; color: white;" viewBox="0 0 24 24"><path fill="currentColor" d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4s-4 1.79-4 4s1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>';
                    parent.appendChild(icon);
                }
          }}
        />
      </Avatar>
      <Box>
        <Typography
          variant="heading"
          fontWeight={700}
          fontSize={{ xs: 14, md: 16 }}
        >
          {details.type == "AI" ? "BotAI Chatbot" : "You"}
        </Typography>
        <Typography fontSize={{ xs: 12, md: 16 }}>{details.text}</Typography>
        <Stack direction={"row"} gap={2} alignItems={"center"} mt={1}>
          <Typography fontSize={{ xs: 8, md: 12 }} color={"text.secondary"}>
            {details.time ? format(new Date(details.time), "hh:mm a") : ""}
          </Typography>

          {details.type == "AI" && !readOnly && (
            <Stack
              direction={"row"}
              visibility={{ xs: "visible", md: "hidden" }}
              sx={{
                opacity: { xs: 1, md: 0 },
                transition: "opacity 400ms ease",
              }}
              className="feedback-btns"
            >
              <IconButton
                size="small"
                onClick={() => setIsRating((prev) => !prev)}
              >
                {!isRating && <ThumbUpOffAltIcon fontSize="inherit" />}
                {isRating && <ThumbUpAltIcon fontSize="inherit" />}
              </IconButton>
              <IconButton
                size="small"
                onClick={() => {
                  setSelectedChatId(details.id);
                  showFeedbackModal();
                }}
              >
                <ThumbDownOffAltIcon fontSize="inherit" />
              </IconButton>
            </Stack>
          )}
        </Stack>

        {(isRating || details.rating > 0) && details.type == "AI" && (
          <Box pt={{ xs: 1, md: 2 }}>
            <Typography
              component={"legend"}
              fontSize={{ xs: 10, md: 12 }}
              mb={0.5}
            >
              {readOnly ? "Rating:" : "Rate this reponse:"}
            </Typography>
            <Rating
              name="simple-controlled"
              value={details.rating > 0 ? details.rating : rating}
              onChange={(event, newValue) => {
                setRating(newValue);
              }}
              sx={{
                width: "auto",
              }}
              readOnly={readOnly}
            />
          </Box>
        )}

        {details.feedback && (
          <Typography pt={1} fontSize={{ xs: 10, md: 16 }}>
            <Box component={"span"} fontWeight={600}>
              Feedback:
            </Box>
            <Box component={"span"}>{` ${details.feedback}`}</Box>
          </Typography>
        )}
      </Box>
    </Stack>
  );
}
