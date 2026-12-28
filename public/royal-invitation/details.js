/** Everything guests read. Empty "" or [] = that part disappears. Dates are YYYY-MM-DD, times are 24-hour HH:MM. */
const DATA = {
  first:  { name: "Kashish", family: "" },
  second: { name: "Mihir", family: "" },
  shloka: "॥ श्री गणेशाय नमः ॥",
  blessings: [],
  invite: "With full hearts, we invite you to our wedding",
  date: "2026-12-31", time: "", utcOffset: "+05:30",
  weddingTitle: "Shubh Vivah",
  // The four stages, one painted scene each, in this order. Fill in date, time, place or dress and that line appears.
  // The last stage always uses the wedding date and time above.
  stages: {
    muhurat: { name: "Mandap Muhurat", note: "We begin with prayers to Lord Ganesha", date: "", time: "", place: "", dress: "" },
    haldi: { name: "Haldi", note: "Turmeric, flowers and blessings for the bride and groom", date: "", time: "", place: "", dress: "" },
    bhojan: { name: "Bhojan Samarambh", note: "Dinner together under the stars", date: "", time: "", place: "", dress: "" },
    hastmelap: { name: "Hastmelap", note: "Shubh Vivah, when the bride and groom join hands", place: "", dress: "" }
  },
  // map = what Google Maps should look for. It shows only the city now: put the hall's full name and address here for the exact spot.
  // maps = optional Google Maps link copied from the app, used by the directions button instead.
  venue: { name: "Surat", address: "", map: "Surat, Gujarat, India", maps: "" },
  story: "", 
  // Pre-wedding gallery. SAMPLE PHOTOS for showing the design: these are models, not the couple. Replace before sending to guests.
  // Your own: put files in a "photos" folder and list "photos/1.jpg". Any number, any shape. The first is the big opening photo.
  // focus = which point of the photo stays in view when a screen crops it. {w} = the width each screen asks for.
  // Free Unsplash licence. Photos by iKshana Productions, Sabesh Photography, Dibakar Roy, @amishthakkar and @lovearya.
  photos: [
    { src: "photos/sample-1-{w}.webp", focus: "52% 46%" },
    "photos/sample-2-{w}.webp",
    "photos/sample-3-{w}.webp",
    "photos/sample-4-{w}.webp",
    "photos/sample-5-{w}.webp",
    "photos/sample-6-{w}.webp",
    "photos/sample-7-{w}.webp",
    "photos/sample-8-{w}.webp",
    "photos/sample-9-{w}.webp",
    "photos/sample-10-{w}.webp",
    "photos/sample-11-{w}.webp"
  ],
  // Two-page invitation guests can download. Made from this file by "npm run card": run it again after changing any detail.
  // The PDF now shows SAMPLE TIMES (see scripts/make-card.mjs) until real times are filled in above.
  card: "card/Kashish-Mihir-Invitation.pdf",
  notes: [],
  rsvp: { whatsapp: "", by: "" },
  music: "",
  closing: "", hashtag: "",
  words: { and: "and", blessings: "With the blessings of", open: "Scroll to open the doors", countdown: "Until we say yes",
    days: "days", hours: "hours", minutes: "minutes", seconds: "seconds", stages: "The celebrations", dress: "Wear", story: "Our story", card: "Our invitation", cardNote: "Keep it, or share it with your family", download: "Download invitation", openCard: "Open the invitation", photos: "Before the wedding", photosNote: "Our pre-wedding moments", openPhoto: "Open photo", close: "Close", previous: "Previous photo", next: "Next photo",
    venue: "Where", directions: "Get directions", mapTitle: "Map of the venue", calendar: "Add to calendar", notes: "Good to know", rsvp: "Will you come?", rsvpBy: "Please reply by",
    yourName: "Your name", answer: "Your answer", guests: "How many of you", yes: "Yes, we will be there", no: "Sorry, we can't make it", send: "Send on WhatsApp", locale: "en-IN" }
};
