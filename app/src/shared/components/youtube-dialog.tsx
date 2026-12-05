/**
 * @file youtube-dialog.tsx — Modal player for a YouTube video
 * @shared
 * @dependencies @mui/material, @mui/icons-material
 */
import { Box, Dialog, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { getYouTubeEmbedUrl } from "@/shared/portfolio-videos";

interface YouTubeDialogProps {
  videoId: string | null;
  title: string;
  portrait?: boolean;
  onClose: () => void;
}

/** Opens the video in a modal; the iframe only mounts while open so nothing loads until clicked. */
function YouTubeDialog({
  videoId,
  title,
  portrait = false,
  onClose,
}: YouTubeDialogProps): React.JSX.Element {
  return (
    <Dialog
      open={videoId != null}
      onClose={onClose}
      maxWidth={portrait ? "xs" : "md"}
      fullWidth
      slotProps={{
        paper: { sx: { bgcolor: "#000", borderRadius: 2, overflow: "hidden" } },
      }}
    >
      <IconButton
        aria-label="Close video"
        onClick={onClose}
        sx={{
          position: "absolute",
          top: 8,
          right: 8,
          zIndex: 1,
          color: "#FFFFFF",
          bgcolor: "rgba(0, 0, 0, 0.5)",
          "&:hover": { bgcolor: "rgba(0, 0, 0, 0.7)" },
        }}
      >
        <CloseIcon />
      </IconButton>
      {videoId != null && (
        <Box sx={{ aspectRatio: portrait ? "9/16" : "16/9", width: "100%" }}>
          <Box
            component="iframe"
            src={getYouTubeEmbedUrl(videoId)}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            sx={{ width: "100%", height: "100%", border: 0, display: "block" }}
          />
        </Box>
      )}
    </Dialog>
  );
}

export default YouTubeDialog;
