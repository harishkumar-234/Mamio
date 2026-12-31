/**
 * Centralized registry of protected original Mamio visual assets.
 * All artwork is served directly from /assets without alteration.
 */
export const MAMIO_ASSETS = {
  logo: '/assets/logo/Logo.webp',
  exploreMap: '/assets/Explore%20BG%20Image.webp',
  characters: {
    raul: '/assets/characters/Rahul.png',
    chiyan: '/assets/characters/Chiyan.png',
    bubble: '/assets/characters/Bubble.png',
    rollo: '/assets/characters/Rollo.png',
    chumbo: '/assets/characters/Chumbo.png',
    bumper: '/assets/characters/Bumper.png',
  },
  videos: {
    scene1: '/assets/videos/Scene-1.mp4',
    scene2: '/assets/videos/Scene-2.mp4',
    scene3: '/assets/videos/Scene-3.mp4',
    scene4: '/assets/videos/Scene-4.mp4',
  },
} as const;
