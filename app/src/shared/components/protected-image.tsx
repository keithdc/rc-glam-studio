/**
 * @file protected-image.tsx — Image with save-as deterrents
 * @shared
 * @dependencies @mui/material
 *
 * Deters casual right-click save and drag-off. Cannot block OS screenshots.
 */
import { Box } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";

interface ProtectedImageProps {
  src: string;
  alt: string;
  /** Stretch to fill the parent (thumbnails). Default true. */
  fill?: boolean;
  sx?: SxProps<Theme>;
}

/** Renders an image that cannot be easily saved via right-click or drag. */
function ProtectedImage({
  src,
  alt,
  fill = true,
  sx,
}: ProtectedImageProps): React.JSX.Element {
  return (
    <Box
      onContextMenu={(event: React.MouseEvent): void => {
        event.preventDefault();
      }}
      sx={{
        position: "relative",
        overflow: "hidden",
        userSelect: "none",
        width: "100%",
        height: fill ? "100%" : "auto",
        lineHeight: 0,
        "@media print": { visibility: "hidden" },
      }}
    >
      <Box
        component="img"
        src={src}
        alt={alt}
        draggable={false}
        sx={{
          display: "block",
          pointerEvents: "none",
          userSelect: "none",
          ...sx,
        }}
      />
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
        }}
      />
    </Box>
  );
}

export default ProtectedImage;
