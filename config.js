/* =====================================================================
   ✏️ config.js — EVERYTHING YOU EDIT LIVES HERE (plus the letter in index.html)
   Rules so nothing breaks:
   • Keep every "quote" and , comma exactly as shown.
   • Inside "quotes" don't type another double quote ("). Use ' or ’ instead.
   • A new line inside text = type \n   (example: "Song title\nWhy I love it")
   • Photos: "photos/name.jpg"  (put the files in the photos folder). "" = placeholder.
   • If a photo path is wrong, the placeholder is shown instead (site won't break).
   ===================================================================== */
const CONFIG = {

  /* ✏️ #1 — LINKS & TRACKING */
  VOICE_URL:  "https://drive.google.com/drive/folders/1Rg7LL2_TWJtxgY_x0yn6rctRrihzwepS?usp=drive_link", // Google Drive link of your voice recording
  TRACK_URL:  "https://drive.google.com/drive/folders/1Rg7LL2_TWJtxgY_x0yn6rctRrihzwepS?usp=drive_link",       // Google Apps Script web app URL (empty = only saves on this device)
  ADMIN_CODE: "1313",   // secret code to reveal the hidden visitor counter (bottom-right corner)

  /* ✏️ #2 — PHOTO AFTER THE QUIZ ANSWER (one per answer) */
  RESULT_PHOTOS: {
    A:  "Opa para sayo.jpg",   // picked A (birthday)
    B:  "For you.png",   // picked B (13th month)
    C:  "Heart Pose.jpg",   // picked C (Christmas)
    D:  "Double okay.jpg",   // picked D (Basta alam ko)
    NO: "Double okay.jpg"    // answered "No" to the first question
  },

  /* ✏️ #3 — QUIZ MESSAGES */
  MESSAGES: {
    A:  "Aww, it's okay. You tried honey😙❤️.",
    B:  "Yeheyyy!!! You got it honey!😙❤️👏😍.",
    C:  "Aww, it's okay. You tried honey😙❤️.",
    D:  "Sige po boss🗿😝.",
    NO: "Aww, it's okay. I'll remind you that it's our 13th monthsarry!!!🥳🥰."
  },

  /* ✏️ #4 — FLOATING PHOTOS BESIDE THE LETTER (first half = left, second half = right)
     Default is 10. You can add or remove photos; the layout adjusts itself. */
  LETTER_PHOTOS: ["Angas niDol.jpeg", "Cute dinn.jpeg", "Cute mann.jpeg", "Dayum.jpeg", "First pic.jpeg", "Mehehe.jpeg", "Pookie.jpeg", "Pretty.jpeg", "Silleh.jpeg", "So finee.jpeg"],

  /* ✏️ #5 — "Discover thingz" BOARD */
  BOARD_PHOTOS_TITLE: "My favorite pictures of you.",
  BOARD_PHOTOS: [
     { img: "Mwuahh.jpeg", desc: "Photo title/nLolz."}, 
     { img: "Proud me honey.jpeg", desc: "Photo title/nLolz."},
     { img: "Cute Smile.jpeg", desc: "Photo title/nLolz."},
     { img: "Silleh smile.jpeg", desc: "Photo title/nLolz."},
     { img: "Pretty smile.jpeg", desc: "Photo title/nLolz."},
     { img: "Shexy.jpeg", desc: "Photo Title/nLolz."} 
], // 6 photos

  BOARD_MUSIC_TITLE: "My favorite musics🎧.",
  BOARD_MUSIC: [                                    // 6 songs: img = cover photo, desc = description
    { img: "Habang Buhay.jpg", audio: "Zack Tabudlo - Habang Buhay.mp3", desc: "Habang Buhay - Zack Tabudlo\nWhy this song reminds me of you" },
    { img: "About you.jpg", audio: "The 1975 - About You (Official).mp3", desc: "About You - 1975\nWhy this song reminds me of you" },
    { img: "Tek it.jpg", audio: "Cafuné - Tek It (I Watch The Moon) [Official Video].mp3", desc: "I watch the moon - Cafune\nWhy this song reminds me of you" },
    { img: "Heaven sent.jpg", audio: "heaven sent (slowed + reverb).mp3", desc: "Heaven Sent - tevomxntana\nWhy this song reminds me of you" },
    { img: "Faded off.jpg", audio: "Hev Abi - FADED OFF feat. MANILA GREY.mp3", desc: "FADED OFF - Hev Abi\nWhy this song reminds me of you" },
    { img: "Save your tears.jpg", audio: "The Weeknd - Save Your Tears (Official Music Video).mp3", desc: "Save your tears - Weeknd\nWhy this song reminds me of you" }
  ]
};
