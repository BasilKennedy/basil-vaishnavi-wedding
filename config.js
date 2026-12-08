/*
  RSVP settings for the wedding invite.

  1. Paste the Web app URL from your Google Apps Script deployment between the quotes below.
     It looks like: https://script.google.com/macros/s/AKfy..../exec
  2. Save this file and upload it to your GitHub repository again (replace the old file).

  Until a URL is pasted here, the RSVP form sends guests to WhatsApp instead.
*/
window.RSVP_CONFIG = {
  endpoint: "https://script.google.com/macros/s/AKfycbw1o2ewRBRoJsPdBRwV8zJ-KZ5SihHvzPy-ueeIoNp5bXXj4-_oS2o0qdx_VDtIrRtKPA/exec",

  // WhatsApp number (with country code, digits only) used if the sheet can't be reached.
  whatsapp: "919497733812"
};
