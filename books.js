/*
  THE ONLY FILE YOU EDIT AT A BOOK LAUNCH.
  See ../UPDATING.md. One object per book, in series order.

  status:  "live"     -> shows Buy buttons (needs kindleAsin; paperbackAsin optional)
           "soon"     -> shows "Coming <when>" (cover optional)
           "writing"  -> shows "In the works" spine card (no cover needed)
  ASINs come from the KDP Bookshelf or the Amazon product page. Never guess one.
  The same ASIN works on every Amazon store, so the store picker just swaps the domain.
*/
window.SERIES = {
  name: "How to Piss Off",
  penName: "Dimes Holdings",
  instagram: "",          // e.g. "howtopissoff" once the account exists (no @)
  seriesUrl: "",          // Amazon series page URL once KDP has linked the books
  annoyForm: "https://docs.google.com/forms/d/e/1FAIpQLScOPVzbrHiMA1g9izv5GC_hjH5pOpz2gI7zWSbU9bLcuW28ng/viewform"  // Google Form "What annoys you?" (responses go to a linked Google Sheet)
};

window.BOOKS = [
  {
    id: "italy",
    title: "How to Piss Off an Italian",
    subtitle: "A Guide to Not Getting Yelled At in Italian, or Making Sure You Do",
    color: "#F4543A",
    cover: "covers/italy.jpg",
    alarm: "Nonna Alarm Scale",
    hook: "This is a manual for offending sixty million people.",
    inside: "The cheese that must never touch the fish. The coffee that stops being acceptable after lunch. The kiss count that changes at the border. The yellow parking space that costs you your car.",
    status: "live",
    kindleAsin: "B0HV1YRTH7",
    paperbackAsin: "B0HVZYZ4S1"
  },
  {
    id: "netherlands",
    title: "How to Piss Off a Dutch Person",
    subtitle: "A Guide to Not Getting Told Off in Dutch, or Making Sure You Do",
    color: "#FF7A00",
    cover: "covers/netherlands.jpg",
    alarm: "Oma Alarm Scale",
    hook: "This is a manual for offending eighteen million people.",
    inside: "The second biscuit you were not offered. The Tikkie you forgot to pay. The bike lane you mistook for a sidewalk. The hot sauce you requested for Oma's stamppot.",
    status: "live",
    kindleAsin: "B0HTZP2B97",
    paperbackAsin: "B0HW2TT698"
  },
  {
    id: "hong-kong",
    title: "How to Piss Off a Hongkonger",
    subtitle: "A Guide to Not Getting Scolded in Cantonese, or Making Sure You Do",
    color: "#D6256D",
    cover: "covers/hong-kong.jpg",
    alarm: "Auntie Alarm Scale",
    hook: "This is a manual for offending seven and a half million people.",
    inside: "The escalator side you stood on. The red packet you filled with old notes. The clock you gave your boss. The fourteenth floor you were happy to live on.",
    status: "soon",
    when: "to Amazon this week",
    kindleAsin: "B0HV9H9NW8",   // switch status to "live" once the Amazon page is up
    paperbackAsin: ""
  },
  {
    id: "czech",
    title: "How to Piss Off a Czech",
    subtitle: "A Guide to Not Getting Grumbled At in Czech, or Making Sure You Do",
    color: "#F2B21B",
    status: "writing"
  },
  {
    id: "england",
    title: "How to Piss Off an English Person",
    subtitle: "A Guide to Not Getting Tutted At in English, or Making Sure You Do",
    color: "#1F4E8C",
    status: "writing"
  }
];
