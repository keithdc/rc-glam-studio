/**
 * @file pricing-section.tsx — Pricing tiers with brand descriptions
 * @feature home
 * @dependencies @mui/material, magicui components
 */
import { useState } from "react";
import { Box, Container, Typography, Stack, Chip, Button } from "@mui/material";
import Grid from "@mui/material/Grid2";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { ScrollReveal } from "@/components/magicui/scroll-reveal";
import { BoxReveal } from "@/components/magicui/box-reveal";
import { BorderBeam } from "@/components/magicui/border-beam";

// --- Pricing Tier Data ---
interface PricingTier {
  name: string;
  tagline: string;
  price: string;
  /** Shown after the price, e.g. "per head". */
  priceSuffix: string;
  /** Tier-specific exclusions shown alongside the shared fare note. */
  exclusions?: string[];
  description: string;
  brands: string[];
  features: string[];
  popular?: boolean;
}

const BRAND_PREVIEW_COUNT = 8;
const FARE_NOTE = "Transportation fare not included";

const PRICING_TIERS: PricingTier[] = [
  {
    name: "Bloom",
    tagline: "Everyday Glow",
    price: "₱2,500",
    priceSuffix: "per head",
    exclusions: ["Hair styling not included"],
    description:
      "Quality products that deliver a beautiful, natural finish. Most often chosen for graduations and small events, party guests, or whenever you want to look polished without the premium price tag.",
    brands: [
      "Maybelline",
      "L'Oréal",
      "Issy & Co.",
      "Colourette Cosmetics",
      "Happy Skin",
      "Lovely Causemetics",
      "Vice Cosmetics",
      "Absidy Beauty",
      "GRWM Cosmetics",
      "Sunnies Face",
      "Careline Cosmetics",
      "Strokes Beauty Lab",
      "Cloud Beauty",
      "ColourPop",
      "Detail Cosmetics",
      "Sea Makeup",
    ],
    features: [
      "Full face traditional makeup",
      "Strip lash application",
      "Basic contouring & highlighting",
      "Setting spray for 6–8 hour wear",
      "1 look / no major revisions",
    ],
  },
  {
    name: "Luxe",
    tagline: "Event Ready",
    price: "₱3,500",
    priceSuffix: "per head",
    description:
      "Premium brands known for flawless HD coverage and long-lasting wear. Ideal for brides' entourage, debut celebrants, proms, and any occasion you want to look camera-ready. We use a mix of local and international brands for this service.",
    brands: [
      "Dior",
      "MAC",
      "Charlotte Tilbury",
      "Natasha Denona",
      "Makeup by Mario",
      "NARS",
      "Estée Lauder",
      "Bobbi Brown",
      "Morphe",
      "Milani",
      "ONE/SIZE",
      "got2b",
      "Embryolisse",
      "Canmake",
      "L.A. Girl Cosmetics",
      "Maybelline",
      "L'Oréal",
      "Issy & Co.",
      "Colourette Cosmetics",
      "Happy Skin",
      "Lovely Causemetics",
      "Vice Cosmetics",
      "Absidy Beauty",
      "GRWM Cosmetics",
      "Sunnies Face",
      "Careline Cosmetics",
      "Strokes Beauty Lab",
      "Cloud Beauty",
      "ColourPop",
      "Detail Cosmetics",
    ],
    features: [
      "Full face HD makeup application",
      "Premium lash application",
      "Airbrush-finish setting for 10–12 hour wear",
      "Sculpted contouring & glass-skin highlight",
      "Lip liner & custom lip color mix",
      "One revision during session",
      "Hair styling in your preferred design",
    ],
    popular: true,
  },
  {
    name: "Prestige",
    tagline: "Bridal Luxury",
    price: "₱25,000+",
    priceSuffix: "bridal & wedding",
    description:
      "A curated mix of luxury and prestige brands, chosen for your skin and your day. Exclusively for brides, editorial shoots, and VIP clients who want nothing but perfection from prep to the last dance.",
    brands: [
      "Dior",
      "MAC",
      "Charlotte Tilbury",
      "Natasha Denona",
      "Makeup by Mario",
      "NARS",
      "Estée Lauder",
      "Bobbi Brown",
      "Morphe",
      "Milani",
      "ONE/SIZE",
      "got2b",
      "Embryolisse",
      "Benefit",
      "Canmake",
      "Huda Beauty",
      "L.A. Girl Cosmetics",
    ],
    features: [
      "Full face luxury makeup application — traditional makeup finish",
      "3D mink or silk lash application",
      "Flawless base for 14+ hour wear",
      "Pre-session skin prep & facial massage",
      "Trial session not included (book separately below)",
      "Unlimited revisions + touch-up kit",
      "Advanced sculpting & glass-skin highlight",
      "Brow sculpting & tinting",
     ,
      "Hair styling in your preferred design",
      "Free makeup for the mother of the bride & groom",
    ],
  },
];

/** Individual pricing card component. */
function PricingCard({ tier }: { tier: PricingTier }): React.JSX.Element {
  const [showAllBrands, setShowAllBrands] = useState(false);
  const hiddenBrandCount = Math.max(0, tier.brands.length - BRAND_PREVIEW_COUNT);
  const visibleBrands = showAllBrands
    ? tier.brands
    : tier.brands.slice(0, BRAND_PREVIEW_COUNT);

  return (
    <Box
      sx={{
        position: "relative",
        borderRadius: 3,
        overflow: "hidden",
        bgcolor: "background.paper",
        border: 1,
        borderColor: tier.popular ? "primary.main" : "divider",
        p: { xs: 3, sm: 3.5, md: 4 },
        width: "100%",
        flex: 1,
        alignSelf: "stretch",
        height: { xs: "auto", md: "100%" },
        minHeight: { md: "100%" },
        display: "flex",
        flexDirection: "column",
        transition: "all 0.3s ease",
        "&:hover": {
          borderColor: "primary.light",
          transform: "translateY(-4px)",
          boxShadow: "0 12px 40px rgba(183, 110, 121, 0.15)",
        },
      }}
    >
      {/* BorderBeam on popular tier */}
      {tier.popular && (
        <BorderBeam
          size={150}
          duration={10}
          colorFrom="#B76E79"
          colorTo="#D4A0A7"
        />
      )}

      {/* --- Header --- */}
      <Box sx={{ mb: 3 }}>
        <Box
          sx={{
            minHeight: 32,
            mb: 1.5,
            display: "flex",
            alignItems: "center",
          }}
        >
          {tier.popular && (
            <Chip
              label="Most Popular"
              size="small"
              color="primary"
              sx={{ fontWeight: 600, fontSize: "0.7rem" }}
            />
          )}
        </Box>
        <Typography variant="h5" sx={{ fontWeight: 600, mb: 0.5 }}>
          {tier.name}
        </Typography>
        <Typography
          variant="body2"
          sx={{ color: "primary.main", fontStyle: "italic" }}
        >
          {tier.tagline}
        </Typography>
      </Box>

      {/* --- Price --- */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="caption" sx={{ color: "text.secondary" }}>
          Starting at
        </Typography>
        <Box sx={{ display: "flex", alignItems: "baseline", flexWrap: "wrap", columnGap: 1 }}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              color: "text.primary",
              fontSize: { xs: "2rem", md: "2.5rem" },
            }}
          >
            {tier.price}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            {tier.priceSuffix}
          </Typography>
        </Box>
      </Box>

      {/* --- Description --- */}
      <Typography
        variant="body2"
        sx={{ color: "text.secondary", mb: 3, lineHeight: 1.7 }}
      >
        {tier.description}
      </Typography>

      {/* --- Brands Used --- */}
      <Box sx={{ mb: 3 }}>
        <Typography
          variant="overline"
          sx={{ color: "primary.main", letterSpacing: 2, fontSize: "0.65rem" }}
        >
          Brands We Use
        </Typography>
        <Stack direction="row" flexWrap="wrap" gap={0.5} sx={{ mt: 1 }}>
          {visibleBrands.map((brand) => (
            <Chip
              key={brand}
              label={brand}
              size="small"
              variant="outlined"
              sx={{
                fontSize: "0.7rem",
                height: 24,
                borderColor: "divider",
                color: "text.secondary",
              }}
            />
          ))}
          {hiddenBrandCount > 0 && (
            <Chip
              label={showAllBrands ? "Show less" : `+${String(hiddenBrandCount)} more`}
              size="small"
              color="primary"
              variant="outlined"
              onClick={(): void => {
                setShowAllBrands((open) => !open);
              }}
              sx={{ fontSize: "0.7rem", height: 24 }}
            />
          )}
        </Stack>
      </Box>

      {/* --- Features --- */}
      <Stack spacing={1.5} sx={{ mb: 4, flex: 1 }}>
        {tier.features.map((feature) => (
          <Box
            key={feature}
            sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}
          >
            <CheckCircleIcon
              sx={{
                fontSize: 16,
                color: "primary.main",
                mt: 0.3,
                flexShrink: 0,
              }}
            />
            <Typography
              variant="body2"
              sx={{ color: "text.secondary", fontSize: "0.85rem" }}
            >
              {feature}
            </Typography>
          </Box>
        ))}
      </Stack>

      {/* --- Exclusions --- */}
      <Stack
        spacing={1}
        sx={{ mb: 3, pt: 2, borderTop: 1, borderColor: "divider" }}
      >
        {[FARE_NOTE, ...(tier.exclusions ?? [])].map((note) => (
          <Box key={note} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <InfoOutlinedIcon
              sx={{ fontSize: 16, color: "text.secondary", flexShrink: 0 }}
            />
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                fontSize: "0.8rem",
                fontStyle: "italic",
              }}
            >
              {note}
            </Typography>
          </Box>
        ))}
      </Stack>

      {/* --- CTA --- */}
      <Button
        variant={tier.popular ? "contained" : "outlined"}
        color="primary"
        fullWidth
        href={`#contact-${tier.name.toLowerCase()}`}
        sx={{ mt: "auto" }}
      >
        Book {tier.name}
      </Button>
    </Box>
  );
}

// --- Trial Makeup Session ---
interface TrialBlock {
  title: string;
  items: string[];
}

const TRIAL_PRICE = "₱7,000";

const TRIAL_BLOCKS: TrialBlock[] = [
  {
    title: "What to Expect",
    items: [
      "Duration: typically 1.5 to 3 hours for a full face of makeup and hairstyling.",
      "Collaboration: you and your artist test products, adjust shades, experiment with the finish (airbrush vs. traditional), and refine the style based on your feedback.",
      "Longevity test: keep the makeup on for the rest of the day to see how it wears, how it feels, and how it holds up in different lighting and humidity.",
    ],
  },
  {
    title: "When to Book",
    items: [
      "3 to 6 months before the wedding: great for an early look and product test.",
      "2 to 3 months before: ideal once your dress, theme, and accessories are finalized.",
    ],
  },
  {
    title: "How to Prepare",
    items: [
      "What to wear: a white, cream, or neutral top with a neckline similar to your wedding dress.",
      "Skin: arrive with clean, moisturized skin (or follow your artist's prep instructions) and avoid heavy new treatments right before.",
      "What to bring: 3 to 5 inspiration photos, your hair accessories or veil, your jewelry, and a photo of your dress.",
      "Companions: bring at most one trusted second opinion rather than a large group.",
    ],
  },
];

/** Trial makeup session details shown below the package cards. */
function TrialSessionCard(): React.JSX.Element {
  return (
    <Box
      sx={{
        mt: { xs: 3, md: 5 },
        p: { xs: 3, md: 4 },
        borderRadius: 3,
        border: 1,
        borderColor: "divider",
        bgcolor: "background.paper",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "baseline",
          justifyContent: "space-between",
          gap: 1,
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 600 }}>
            Trial Makeup Session
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "primary.main", fontStyle: "italic" }}
          >
            Recommended for brides before the big day
          </Typography>
        </Box>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          {TRIAL_PRICE}
        </Typography>
      </Box>
      <Grid container spacing={{ xs: 3, md: 4 }}>
        {TRIAL_BLOCKS.map((block) => (
          <Grid key={block.title} size={{ xs: 12, md: 4 }}>
            <Typography
              variant="overline"
              sx={{ color: "primary.main", letterSpacing: 2, fontSize: "0.7rem" }}
            >
              {block.title}
            </Typography>
            <Stack spacing={1.25} sx={{ mt: 1 }}>
              {block.items.map((item) => (
                <Box key={item} sx={{ display: "flex", gap: 1 }}>
                  <CheckCircleIcon
                    sx={{
                      fontSize: 16,
                      color: "primary.main",
                      mt: 0.3,
                      flexShrink: 0,
                    }}
                  />
                  <Typography
                    variant="body2"
                    sx={{ color: "text.secondary", fontSize: "0.85rem" }}
                  >
                    {item}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

/** Pricing section with three tiers showing brands and features. */
function PricingSection(): React.JSX.Element {
  return (
    <Box
      component="section"
      id="pricing"
      sx={{
        py: { xs: 6, sm: 8, md: 16 },
        background: (theme) =>
          theme.palette.mode === "dark"
            ? "linear-gradient(180deg, transparent 0%, rgba(183, 110, 121, 0.03) 50%, transparent 100%)"
            : "linear-gradient(180deg, transparent 0%, rgba(183, 110, 121, 0.04) 50%, transparent 100%)",
      }}
    >
      <Container maxWidth="lg">
        {/* --- Section Header --- */}
        <Box sx={{ textAlign: "center", mb: { xs: 4, sm: 5, md: 8 } }}>
          <ScrollReveal direction="up">
            <Typography
              variant="overline"
              sx={{
                color: "primary.main",
                letterSpacing: 3,
                mb: 2,
                display: "block",
              }}
            >
              Investment
            </Typography>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.1}>
            <BoxReveal boxColor="#B76E79" duration={0.6}>
              <Typography
                variant="h2"
                sx={{ fontSize: { xs: "1.75rem", md: "3rem" } }}
              >
                Choose Your Glam
              </Typography>
            </BoxReveal>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.2}>
            <Typography
              variant="body1"
              sx={{ color: "text.secondary", mt: 2, maxWidth: 550, mx: "auto" }}
            >
              Every tier delivers a flawless finish — the difference is in the
              luxury of the products and the depth of the experience.
            </Typography>
          </ScrollReveal>
        </Box>

        <Box
          data-pricing-grid="equal"
          sx={{
            display: { xs: "flex", md: "grid" },
            flexDirection: { xs: "column", md: "unset" },
            gridTemplateColumns: { md: "repeat(3, minmax(0, 1fr))" },
            gridAutoRows: { md: "1fr" },
            alignItems: { md: "stretch" },
            gap: { xs: 2, sm: 2.5, md: 3 },
          }}
        >
          {PRICING_TIERS.map((tier) => (
            <Box
              key={tier.name}
              sx={{
                display: "flex",
                height: { md: "100%" },
                minHeight: { md: 0 },
              }}
            >
              <PricingCard tier={tier} />
            </Box>
          ))}
        </Box>

        <ScrollReveal direction="up" delay={0.2}>
          <TrialSessionCard />
        </ScrollReveal>

        {/* --- Note --- */}
        <ScrollReveal direction="up" delay={0.4}>
          <Typography
            variant="body2"
            sx={{
              textAlign: "center",
              color: "text.secondary",
              mt: { xs: 3, md: 5 },
              fontStyle: "italic",
              fontSize: "0.8rem",
            }}
          >
            Wedding and bridal packages are priced per event — message me to
            discuss your date, venue, and entourage. Transportation fare is not
            included in any package. Other prices may vary based on location,
            group size, and additional services.
          </Typography>
        </ScrollReveal>
      </Container>
    </Box>
  );
}

export default PricingSection;
