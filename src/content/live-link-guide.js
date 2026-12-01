import { APP_STORE_URL, locales } from "../i18n/locales.js";

export const LIVE_LINK_SEO_MARKER = '<meta name="live-link-guide-seo" />';

export const liveLinkGuide = {
  locale: locales.find(({ code }) => code === "en"),
  href: "/share-live-captions/",
  title: "How to share live captions and translations with a web link",
  description: "Share live captions and translations from your iPhone. Guests scan a QR code or open a link to read in their browser, without downloading an app.",
  category: "Live Link guide",
  date: "2026-12-01",
  appStoreUrl: APP_STORE_URL,
  image: "/images/live-link-conference.webp",
  photo: {
    alt: "Conference attendees facing a presentation screen",
    width: 1600,
    height: 900,
    photographer: "Product School",
    profile: "https://unsplash.com/@productschool",
    source: "https://unsplash.com/photos/people-in-conference-with-projector-screen-in-front-xeEukPZjZi0",
    license: "https://unsplash.com/license",
  },
  intro: [
    "Start a caption or translation session in ekto on your iPhone, then share a Live Link. Guests open the link or scan its QR code to read along in their browser. They do not need to download ekto.",
    "Use the same setup for a guided tour, church service or conference talk. The host captures the speaker’s voice, and guests follow the captions or a translation on their own screens.",
  ],
  requirements: [
    ["For the host", "An iPhone with ekto and PRO to host a Live Link. Allow microphone access and keep the phone where it can hear the speaker clearly."],
    ["For guests", "A phone, tablet or computer with a compatible web browser and an internet connection. Guests open the shared link to read the captions."],
  ],
  steps: [
    ["Choose captions or translation", "Open ekto and choose live captions for the spoken language, or translation into another language. Select the spoken language and the caption languages you want to share before the talk starts."],
    ["Open Live Link", "Open the Live Link panel in ekto. It gives you a viewer link and a QR code for the session. Copy the link to send to guests, or display the QR code for them to scan."],
    ["Share the link with your audience", "Put the link in your event message, group chat or session information. You can also show the QR code on a slide or another screen. Guests can join from their own devices without installing the app."],
    ["Go live and check a guest device", "When you are ready, tap Go Live in ekto and speak a few sentences. Open the viewer link on another device to check that captions appear and the available languages are right for your audience."],
  ],
  guestView: "Guests keep the viewer page open while the host speaks. If the session includes several caption languages, they can choose one from the page’s language menu. Their choices come from the languages the host has made available for that session.",
  uses: [
    {
      id: "tour-guides",
      title: "Tour guides and museum visits",
      paragraphs: [
        "Share the link when the group gathers, before the first explanation. At a museum stop or sightseeing point, speak into the host iPhone while visitors read the translation on their own phones. They can follow the same explanation without each person starting a separate translation session.",
        "Check mobile coverage along the route and keep the microphone close enough to capture your voice. Wind, traffic and a large distance from the speaker can affect the captions. Plan time for guests to read at each stop.",
      ],
    },
    {
      id: "churches",
      title: "Church services and sermons",
      paragraphs: [
        "Display the QR code before the sermon or include the link in your church’s service message. A volunteer can help newcomers open it and choose an available caption language. The congregation can then read the sermon on their own phones.",
        "Test the setup from a seat in the room before the service. Check that the host phone hears the speaker clearly, and add recurring names and church terminology to ekto’s custom words. Review important translations with someone who knows the language.",
      ],
    },
    {
      id: "conferences",
      title: "Conference talks, panels and workshops",
      paragraphs: [
        "Add the viewer link to the session information and put the QR code on a slide before the talk. Give attendees a moment to open the page. They can read live captions or a translation on a phone, tablet or laptop while following the presentation.",
        "Check the venue’s connection and the audio from every speaker you need to caption. During a panel, a phone near one speaker may not pick up everyone equally well. Test the actual seating and microphone arrangement before the audience arrives.",
      ],
    },
  ],
  limits: [
    "Each self-serve Live Link lasts up to one hour and supports up to 100 viewers per room. For a longer session, a larger audience or several rooms, discuss the event with us before making plans.",
    "The host and guests need internet access. Check that the venue’s Wi-Fi or mobile connection works where the host and audience will use it.",
    "Live Link shares caption text and translations. It does not send a video feed or translated speech to the audience.",
    "AI captions and translations can contain mistakes, especially with unclear audio, names and specialist terms. Run a short test with the speaker and the languages you plan to use.",
  ],
  faqs: [
    ["Do guests need to download ekto?", "No. The host uses ekto on an iPhone. Guests open the viewer link in a compatible browser to read the captions or translation."],
    ["Can guests join from Android, a tablet or a computer?", "Yes. Guests use the web viewer rather than the iPhone app. They need a compatible browser and an internet connection. Open the link on the devices you plan to use before the event."],
    ["Can each guest choose a different language?", "Guests can choose from the caption languages available in that session. The host sets those languages in ekto. Guests cannot request a language that the host has not included."],
    ["Do I need PRO to host a Live Link?", "Yes. The host needs PRO in ekto to go live. Guests do not need to install or subscribe to ekto to open the viewer link."],
    ["How long can I share, and how many people can join?", "A self-serve Live Link lasts up to one hour, with up to 100 viewers per room. Contact us about longer events, larger audiences or multiple rooms."],
    ["What happens when I stop sharing?", "The viewer page stops receiving live captions. You can stop sharing without ending your own caption session in ekto."],
  ],
};
