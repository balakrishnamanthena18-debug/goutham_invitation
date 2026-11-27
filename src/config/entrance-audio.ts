/**
 * Entrance audio event interface — compatible with future Phase 13 global audio.
 * Wedding theme is the looping track started on Open Invitation.
 */

export type EntranceAudioEvent =
  | "invitation-activation"
  | "door-opening"
  | "doorway-revealed"
  | "mandap-entered"
  | "replay";

export const entranceAudioManifest = {
  "wedding-theme": {
    filename: "wedding-theme.mp3",
    path: "/assets/audio/wedding-theme.mp3",
    event: "invitation-activation" as EntranceAudioEvent,
    loop: true,
    suggestedDuration: "loopable ceremonial track",
    style: "Wedding invitation background music",
  },
  "temple-bell": {
    filename: "temple-bell.mp3",
    path: "/assets/audio/temple-bell.mp3",
    event: null as EntranceAudioEvent | null,
    loop: false,
    suggestedDuration: "2–4 seconds",
    style: "Natural antique brass temple bell",
  },
  "door-opening": {
    filename: "door-opening.mp3",
    path: "/assets/audio/door-opening.mp3",
    event: "door-opening" as EntranceAudioEvent,
    loop: false,
    suggestedDuration: "1–3 seconds",
    style: "Heavy wooden door and subtle hinge movement",
  },
  "ambient-temple": {
    filename: "ambient-temple.mp3",
    path: "/assets/audio/ambient-temple.mp3",
    event: null as EntranceAudioEvent | null,
    loop: true,
    suggestedDuration: "30–60 seconds",
    style: "Gentle birds and courtyard ambience",
  },
  "transition-chime": {
    filename: "transition-chime.mp3",
    path: "/assets/audio/transition-chime.mp3",
    event: "doorway-revealed" as EntranceAudioEvent,
    loop: false,
    suggestedDuration: "1–2 seconds",
    style: "Soft auspicious instrumental chime",
  },
} as const;

export type EntranceAudioKey = keyof typeof entranceAudioManifest;
