export interface Testimonial {
  name: string;
  area: string;
  city: string;
  rating: number;
  text: string;
  initials: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Ramesh Kumar",
    area: "Whitefield",
    city: "Bengaluru",
    rating: 5,
    initials: "RK",
    text: "Got invisible grills installed on our 12th-floor balcony. The view is completely clear and the kids are safe. Very professional and clean work.",
  },
  {
    name: "Priya Nair",
    area: "Koramangala",
    city: "Bengaluru",
    rating: 5,
    initials: "PN",
    text: "Excellent balcony safety nets for our cat. The team did the measurement carefully and finished neatly. Highly recommend Hiranya Enterprises.",
  },
  {
    name: "Suresh Gowda",
    area: "Kuvempunagar",
    city: "Mysuru",
    rating: 5,
    initials: "SG",
    text: "Pigeon problem on our balcony is finally solved. The net is barely visible and very strong. Fair pricing and on-time installation.",
  },
  {
    name: "Anjali Reddy",
    area: "HSR Layout",
    city: "Bengaluru",
    rating: 5,
    initials: "AR",
    text: "We compared a few vendors and Hiranya gave the best material quality for invisible grills. Two years on, no rust and rock solid.",
  },
  {
    name: "Mohan Rao",
    area: "Gokulam",
    city: "Mysuru",
    rating: 4,
    initials: "MR",
    text: "Good ceiling cloth hangers with smooth pulleys. Sturdy build and they explained the warranty clearly. Happy with the service.",
  },
  {
    name: "Fatima Sheikh",
    area: "Marathahalli",
    city: "Bengaluru",
    rating: 5,
    initials: "FS",
    text: "Free inspection, honest quote and great finishing on our child safety nets. The technicians were polite and quick.",
  },
  {
    name: "Karthik Iyer",
    area: "Jayanagar",
    city: "Bengaluru",
    rating: 5,
    initials: "KI",
    text: "Installed bird spikes on our parapet and sunshades. No more pigeons. Clean job and reasonable price.",
  },
  {
    name: "Deepa Shetty",
    area: "Vijayanagar",
    city: "Mysuru",
    rating: 5,
    initials: "DS",
    text: "Premium quality invisible grills for our villa windows. Looks elegant and feels very secure. Thank you team Hiranya.",
  },
];

export function testimonialsFor(seedIndex: number, count = 4): Testimonial[] {
  const out: Testimonial[] = [];
  for (let i = 0; i < count; i++) {
    out.push(testimonials[(seedIndex + i) % testimonials.length]);
  }
  return out;
}

export const aggregateRating = {
  ratingValue: 4.9,
  reviewCount: 412,
  bestRating: 5,
  worstRating: 1,
};
