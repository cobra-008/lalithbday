// ============================================================
// CONFIGURATION — update these values to customize the site
// ============================================================

// The secret date the user must enter to unlock the site.
// Format stored as "YYYY-MM-DD" for comparison with <input type="date">
export const SECRET_DATE = "2022-08-05"; // 05-08-2022

// The birthday target — midnight IST on 28th July (UTC+5:30)
export const BIRTHDAY_TARGET = new Date("2026-07-28T00:00:00+05:30");

// Wrong-answer message (Tamil/playful)
export const WRONG_ANSWER_MSG = "eruma maadu nalla yoosi";

// ============================================================
// Asset paths — all files served from public/assets/
// ============================================================
export const ASSETS = {
  // 6 photos for the drift section (left: 0,1,2 — right: 3,4,5)
  photos: [
    "/assets/photos/1.jpg",
    "/assets/photos/2.jpg",
    "/assets/photos/3.jpg",
    "/assets/photos/4.jpg",
    "/assets/photos/5.jpg",
    "/assets/photos/6.jpg",
  ],

  // Girl's photo shown at end of Earth zoom sequence
  girlPhoto: "/assets/earth/girl.jpg",

  // Hand PNGs for HoldingHands section
  upperHand: "/assets/hands/upper-hand.png",
  lowerHand: "/assets/hands/lower-hand.png",

  // Angry face for kiss section
  angryFace: "/assets/angry-face.jpg",

  // Message video (plays after kiss interaction)
  celebrationVideo: "/assets/video/message.mp4",

  // Earth scroll-synced video (10 s clip)
  earthVideo: "/assets/video/earth.mp4",
};

// ============================================================
// Person details
// ============================================================
export const NAME = "Muu";
export const PARENTS = "Mr and Mrs Saravanan";
