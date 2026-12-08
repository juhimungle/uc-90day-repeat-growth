export interface DiscoverySample {
  id: string;
  label: string;
  source: string;
  city: string;
  text: string;
}

export const DISCOVERY_SAMPLES: DiscoverySample[] = [
  {
    id: "sample-1",
    label: "Satisfied AC User -> Society WhatsApp Leakage",
    source: "Reddit (r/bangalore)",
    city: "Bengaluru",
    text: "Booked UC for AC foam-jet cleaning in March. Professional was punctual and did a neat job. In May our bathroom sink choked and I just asked my apartment WhatsApp group for a local plumber—didn't even think to open Urban Company.",
  },
  {
    id: "sample-2",
    label: "Washing Machine -> Missing Post-Job Guidance",
    source: "Play Store Review",
    city: "Hyderabad",
    text: "The technician fixed the drainage issue cleanly. However, after he left there was no summary of what was worn out or when to clean the inlet filter next, so I had no idea when to schedule another check.",
  },
  {
    id: "sample-3",
    label: "Salon Loyal -> Blind to Other Categories",
    source: "Reddit (r/mumbai)",
    city: "Mumbai",
    text: "I book Urban Company salon at home every 4 weeks without fail. Honestly never occurred to me to try them for kitchen chimney cleaning or plumbing—I still call our building watchman's contact for that.",
  },
  {
    id: "sample-4",
    label: "Appliance Repair -> Spare Part Trust Anxiety",
    source: "Trustpilot",
    city: "Delhi NCR",
    text: "Technician said my AC PCB board was burnt and quoted a steep replacement. Got a second opinion from the brand service center and it was just a loose capacitor. Lost trust in appliance repairs here.",
  },
  {
    id: "sample-5",
    label: "Deep Cleaning -> Seasonal Only Habit",
    source: "YouTube Comment",
    city: "Pune",
    text: "Great deep cleaning before Diwali! Zero complaints about the team. We just manage with regular house help the rest of the year unless something major comes up.",
  },
  {
    id: "sample-6",
    label: "Menu Complexity -> Pre-Booking Abandonment",
    source: "App Store Review",
    city: "Chennai",
    text: "Wanted to book a basic kitchen refresh after moving in, but couldn't tell if I needed full deep cleaning, appliance clean, or pest control. Closed the app and called a local agency.",
  },
];
