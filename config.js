/* ClockCam site settings. Edit these values only. */
window.CLOCKCAM = {
  price: "$2.99",
  // Stripe Payment Link (test mode while testing, e.g. https://buy.stripe.com/test_...)
  paymentLink: "https://buy.stripe.com/test_REPLACE_ME",
  appUrl: "https://YOUR-APP-URL/",          // where buyers open the app
  businessName: "ClockCam",
  supportEmail: "support@example.com",
  country: "Mauritius",
  lastUpdated: "29 December 2026",

  /* Demo gallery: 5 slots. Images (.jpg .png .webp .gif) or videos (.mp4 .webm .mov).
     Leave src empty "" to show an empty placeholder.
     fit: "cover" fills the phone frame (best for portrait); "contain" shows the whole image. */
  demos: [
    { src: "media/demo1.png", caption: "The clock screen while recording", fit: "cover" },
    { src: "media/demo2.png", caption: "Audio or video, front or back camera", fit: "cover" },
    { src: "media/demo3.jpg", caption: "Your recordings, saved in parts", fit: "cover" },
    { src: "media/demo4.png", caption: "Save all to iCloud in one tap", fit: "cover" },
    { src: "media/demo5.png", caption: "Pause, dim and auto-hiding controls", fit: "cover" }
  ]
};
