/* ClockCam site settings. Edit these values only. */
window.CLOCKCAM = {
  price: "$2.99",

  /* Paddle checkout. Sandbox values while testing; switch all three to live values at launch. */
  paddleEnv: "sandbox",                       // "sandbox" or "live"
  paddleToken: "test_b6ff555ccdfcfdf1adb702ff0a2",       // client-side token (test_… sandbox / live_… live)
  paddlePriceId: "pri_01mb10a7credssn2x25r9ahgd8",   // ClockCam $2.99 one-time price

  appUrl: "https://YOUR-APP-URL/",            // where buyers open the app (shown on success.html)
  businessName: "ClockCam",
  supportEmail: "maestro.ns@icloud.com",
  country: "Mauritius",
  lastUpdated: "29 December 2026",

  /* Demo gallery: 5 slots. Images (.jpg .png .webp .gif) or videos (.mp4 .webm .mov).
     Leave src empty "" to show an empty placeholder.
     fit: "cover" fills the phone frame (best for portrait); "contain" shows the whole image. */
  demos: [
    { src: "media/demo1.jpg", caption: "The clock screen while recording", fit: "contain" },
    { src: "media/demo2.jpg", caption: "Audio or video, front or back camera", fit: "contain" },
    { src: "media/demo3.jpg", caption: "Your recordings, saved in parts", fit: "contain" },
    { src: "media/demo4.jpg", caption: "Save / download option", fit: "contain" },
    { src: "media/demo5.jpg", caption: "Pause, dim and auto-hiding controls", fit: "contain" }
  ]
};

