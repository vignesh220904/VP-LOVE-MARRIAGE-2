/**
 * Calendar Utilities for Vikki & Pappu Wedding
 */

export const WEDDING_EVENTS = {
  reception: {
    title: "Reception: Vikki & Pappu",
    description: "Wedding Reception celebration of Vikki & Pappu at M Weddings & Conventions, Chennai.",
    location: "M Weddings & Conventions, Vanagaram, Chennai – 600095, Tamil Nadu, India",
    startTime: "20270622T190000",
    endTime: "20270622T220000",
    displayDate: "22 June 2027",
    displayTime: "From 7:00 PM Onwards",
  },
  wedding: {
    title: "Wedding Muhurtham: Vikki & Pappu",
    description: "Sacred Wedding Muhurtham of Vikki & Pappu at M Weddings & Conventions, Chennai.",
    location: "M Weddings & Conventions, Vanagaram, Chennai – 600095, Tamil Nadu, India",
    startTime: "20270623T090000",
    endTime: "20270623T100000",
    displayDate: "23 June 2027",
    displayTime: "9:00 AM – 10:00 AM",
  }
};

export function getGoogleCalendarUrl(eventKey = 'wedding') {
  const event = WEDDING_EVENTS[eventKey] || WEDDING_EVENTS.wedding;
  const baseUrl = "https://calendar.google.com/calendar/render?action=TEMPLATE";
  const params = new URLSearchParams({
    text: event.title,
    dates: `${event.startTime}/${event.endTime}`,
    details: event.description,
    location: event.location,
  });
  return `${baseUrl}&${params.toString()}`;
}

export function downloadIcsFile(eventKey = 'wedding') {
  const event = WEDDING_EVENTS[eventKey] || WEDDING_EVENTS.wedding;
  const icsData = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Vikki & Pappu Wedding//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `SUMMARY:${event.title}`,
    `DESCRIPTION:${event.description}`,
    `LOCATION:${event.location}`,
    `DTSTART:${event.startTime}`,
    `DTEND:${event.endTime}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([icsData], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", `Vikki_Pappu_${eventKey}.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
