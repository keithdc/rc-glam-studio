/**
 * @file featured-certificate.tsx — Hero card for the Professional Makeup Class certificate
 * @feature home
 * @dependencies @mui/material, ProtectedImage
 */
import { Box, Button, Chip, Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import ProtectedImage from "@/shared/components/protected-image";
import type { CertificateItem } from "./certificate-card";

interface FeaturedCertificateProps {
  cert: CertificateItem;
  onOpen: () => void;
}

/** Large showcase of the main professional certificate, opening the full scan on click. */
function FeaturedCertificate({
  cert,
  onOpen,
}: FeaturedCertificateProps): React.JSX.Element {
  return (
    <Box
      sx={{
        border: 1,
        borderColor: "primary.main",
        borderRadius: 3,
        bgcolor: "background.paper",
        overflow: "hidden",
        mb: { xs: 3, md: 5 },
        boxShadow: "0 12px 40px rgba(183, 110, 121, 0.15)",
      }}
    >
      <Grid container alignItems="center">
        <Grid size={{ xs: 12, md: 7 }}>
          <Box
            component="button"
            type="button"
            onClick={onOpen}
            aria-label={`View ${cert.course} certificate`}
            sx={{
              display: "block",
              width: "100%",
              p: { xs: 1.5, md: 2.5 },
              border: 0,
              bgcolor: "action.hover",
              cursor: "pointer",
            }}
          >
            <ProtectedImage
              src={cert.src}
              alt=""
              fill={false}
              sx={{ width: "100%", height: "auto" }}
            />
          </Box>
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <Box sx={{ p: { xs: 2.5, md: 4 } }}>
            <Chip
              icon={<WorkspacePremiumIcon />}
              label="Professional Certification"
              color="primary"
              size="small"
              sx={{ fontWeight: 600, mb: 2 }}
            />
            <Typography variant="h4" sx={{ fontSize: { xs: "1.5rem", md: "2rem" } }}>
              {cert.course}
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary", mt: 1 }}>
              Nix Institute of Beauty · {cert.hours} of mentorship
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              {cert.date}
            </Typography>
            {cert.highlight != null && (
              <Typography
                variant="body1"
                sx={{ color: "text.primary", mt: 2, lineHeight: 1.7 }}
              >
                {cert.highlight}
              </Typography>
            )}
            <Button
              variant="outlined"
              color="primary"
              onClick={onOpen}
              sx={{ mt: 3 }}
            >
              View Certificate
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}

export default FeaturedCertificate;
