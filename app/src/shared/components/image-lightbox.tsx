/**
 * @file image-lightbox.tsx — Full-screen (mobile) photo viewer with prev/next
 * @shared
 * @dependencies @mui/material, @mui/icons-material, ProtectedImage
 */
import { useRef } from "react";
import { Box, Dialog, IconButton, Typography, useMediaQuery } from "@mui/material";
import type { Theme } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ProtectedImage from "@/shared/components/protected-image";

export interface LightboxItem {
  src: string;
  label: string;
}

interface ImageLightboxProps {
  items: LightboxItem[];
  /** Index of the open photo, or null when closed. */
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

const SWIPE_THRESHOLD_PX = 50;

const NAV_BUTTON_SX = {
  position: "absolute",
  top: "50%",
  transform: "translateY(-50%)",
  zIndex: 1,
  color: "#FFFFFF",
  bgcolor: "rgba(0, 0, 0, 0.45)",
  "&:hover": { bgcolor: "rgba(0, 0, 0, 0.7)" },
} as const;

/** Opens a photo large; full-screen on mobile, with arrows, swipe, and keyboard navigation. */
function ImageLightbox({
  items,
  index,
  onClose,
  onIndexChange,
}: ImageLightboxProps): React.JSX.Element {
  const isMobile = useMediaQuery((theme: Theme) => theme.breakpoints.down("md"));
  const touchStartX = useRef<number | null>(null);
  const active = index != null ? items[index] : undefined;
  const hasPrev = index != null && index > 0;
  const hasNext = index != null && index < items.length - 1;

  const goPrev = (): void => {
    if (index != null && hasPrev) {
      onIndexChange(index - 1);
    }
  };
  const goNext = (): void => {
    if (index != null && hasNext) {
      onIndexChange(index + 1);
    }
  };

  return (
    <Dialog
      open={active != null}
      onClose={onClose}
      fullScreen={isMobile}
      maxWidth="lg"
      fullWidth
      onKeyDown={(event: React.KeyboardEvent): void => {
        if (event.key === "ArrowLeft") {
          goPrev();
        } else if (event.key === "ArrowRight") {
          goNext();
        }
      }}
      slotProps={{
        paper: {
          sx: {
            bgcolor: "#000",
            backgroundImage: "none",
            overflow: "hidden",
            borderRadius: { xs: 0, md: 2 },
            height: { xs: "100%", md: "90vh" },
          },
        },
      }}
    >
      {active != null && (
        <Box
          onTouchStart={(event: React.TouchEvent): void => {
            touchStartX.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event: React.TouchEvent): void => {
            const startX = touchStartX.current;
            const endX = event.changedTouches[0]?.clientX;
            touchStartX.current = null;
            if (startX == null || endX == null) {
              return;
            }
            if (endX - startX > SWIPE_THRESHOLD_PX) {
              goPrev();
            } else if (startX - endX > SWIPE_THRESHOLD_PX) {
              goNext();
            }
          }}
          sx={{
            position: "relative",
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <IconButton
            aria-label="Close photo"
            onClick={onClose}
            sx={{ ...NAV_BUTTON_SX, top: 16, right: 16, transform: "none" }}
          >
            <CloseIcon />
          </IconButton>
          {hasPrev && (
            <IconButton
              aria-label="Previous photo"
              onClick={goPrev}
              sx={{ ...NAV_BUTTON_SX, left: { xs: 8, md: 16 } }}
            >
              <ChevronLeftIcon />
            </IconButton>
          )}
          {hasNext && (
            <IconButton
              aria-label="Next photo"
              onClick={goNext}
              sx={{ ...NAV_BUTTON_SX, right: { xs: 8, md: 16 } }}
            >
              <ChevronRightIcon />
            </IconButton>
          )}
          <ProtectedImage
            src={active.src}
            alt={active.label}
            sx={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
          <Typography
            variant="caption"
            sx={{
              position: "absolute",
              bottom: 12,
              left: 0,
              right: 0,
              textAlign: "center",
              color: "rgba(255, 255, 255, 0.8)",
              textShadow: "0 1px 3px rgba(0, 0, 0, 0.8)",
            }}
          >
            {index != null ? `${String(index + 1)} / ${String(items.length)}` : ""}
          </Typography>
        </Box>
      )}
    </Dialog>
  );
}

export default ImageLightbox;
