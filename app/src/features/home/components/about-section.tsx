/**
 * @file about-section.tsx — About the artist section with scroll-aware animations
 * @feature home
 * @dependencies framer-motion, @mui/material, magicui components
 */
import { Box, Container, Typography, Stack } from "@mui/material";
import Grid from "@mui/material/Grid2";
import { ScrollReveal } from "@/components/magicui/scroll-reveal";
import { ScrollParallax } from "@/components/magicui/scroll-parallax";
import { BoxReveal } from "@/components/magicui/box-reveal";
import { NumberTicker } from "@/components/magicui/number-ticker";
import AboutPhotoCarousel from "./about-photo-carousel";

// --- Stats Data ---
const STATS = [
  { value: 8, suffix: "+", label: "Years of Practice" },
  { value: 10, suffix: "", label: "Professional Courses" },
];

// --- Story Copy ---
const ABOUT_STORY: string[] = [
  "It started in front of my own mirror. For years, makeup was how I got ready for the days that mattered to me, and soon it was how my closest friends got ready too. Before every birthday, wedding, and graduation, the same message would come: “Can you do mine?” I never said no.",
  "Somewhere between those late-night sessions, I noticed something. It was never really about the lipstick. It was the moment my friend looked up, saw herself, and stood a little taller. I wanted to give that feeling to more people.",
  "So at 34, I stopped treating it as a hobby. I wanted to deserve the trust people were giving me, so I went back to being a student. In 2026 I trained at Nix Institute of Beauty, the official makeup team behind Miss Universe Philippines, completing their 26-hour Professional Makeup Class and becoming an official part of the NIB team. I added masterclasses in eye artistry, airbrush, and hair: braiding, curling, vintage, classic, and updos. I wanted my years of instinct to stand on professional technique.",
  "Today I bring you both: years of learning faces, skin, and emotions, and the training to do it right. On your big day I will be calm, on time, and fully present, and I will treat it like it is mine. Let's make you feel like the most beautiful version of yourself.",
];

/** About section with bi-directional scroll animations and parallax. */
function AboutSection(): React.JSX.Element {
  return (
    <Box
      component="section"
      id="about"
      sx={{
        py: { xs: 6, sm: 8, md: 16 },
        position: "relative",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, sm: 5, md: 8 }} alignItems="center">
          {/* --- About photo carousel --- */}
          <Grid size={{ xs: 12, md: 5 }}>
            <ScrollReveal direction="left" duration={0.7}>
              <ScrollParallax speed={0.15}>
                <AboutPhotoCarousel />
              </ScrollParallax>
            </ScrollReveal>
          </Grid>

          {/* --- Content Side --- */}
          <Grid size={{ xs: 12, md: 7 }}>
            <ScrollReveal direction="right" delay={0.1}>
              <Typography
                variant="overline"
                sx={{
                  color: "primary.main",
                  letterSpacing: 3,
                  mb: 2,
                  display: "block",
                }}
              >
                About the Artist
              </Typography>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.2}>
              <BoxReveal boxColor="#B76E79" duration={0.6} delay={0.1}>
                <Typography
                  variant="h2"
                  sx={{ fontSize: { xs: "2rem", md: "3rem" }, mb: 3 }}
                >
                  From My Own Mirror to Your Big Day
                </Typography>
              </BoxReveal>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.3}>
              {ABOUT_STORY.map((paragraph, index) => (
                <Typography
                  key={paragraph}
                  variant="body1"
                  sx={{
                    color: "text.secondary",
                    mb: index === ABOUT_STORY.length - 1 ? 4 : 2,
                  }}
                >
                  {paragraph}
                </Typography>
              ))}
            </ScrollReveal>

            {/* --- Stats with NumberTicker --- */}
            <ScrollReveal direction="up" delay={0.4}>
              <Stack
                direction="row"
                spacing={4}
                flexWrap="wrap"
                useFlexGap
                sx={{ mt: 2 }}
              >
                {STATS.map((stat) => (
                  <Box
                    key={stat.label}
                    sx={{ textAlign: "center", minWidth: 100 }}
                  >
                    <Typography
                      variant="h3"
                      component="div"
                      sx={{ color: "primary.main", fontWeight: 700 }}
                    >
                      <NumberTicker
                        value={stat.value}
                        className="text-rose-gold font-bold"
                      />
                      <span>{stat.suffix}</span>
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: "text.secondary", mt: 0.5 }}
                    >
                      {stat.label}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </ScrollReveal>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default AboutSection;
