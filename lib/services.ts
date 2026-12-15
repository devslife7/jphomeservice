import {
  Paintbrush,
  Hammer,
  Wrench,
  Lightbulb,
  Trees,
  DoorOpen,
  Droplets,
  Flower2,
  Home,
  Ruler,
  GripVertical,
} from "lucide-react"

export const categories = [
  {
    id: "interior-exterior",
    number: "01",
    title: "Interior & Exterior",
    image: "/img/painting.png",
    alt: "Interior and exterior painting services",
    services: [
      {
        icon: Paintbrush,
        name: "Interior & Exterior Painting",
        description:
          "Professional painting services for walls, ceilings, trim, and exteriors",
      },
      {
        icon: Hammer,
        name: "Drywall Repairs & Installation",
        description:
          "Patching, repair, and complete drywall installation",
      },
      {
        icon: Hammer,
        name: "Carpentry",
        description: "Custom woodworking and general carpentry services",
      },
      {
        icon: Ruler,
        name: "Trim Installation",
        description:
          "Crown molding, baseboards, and decorative trim work",
      },
      {
        icon: DoorOpen,
        name: "Door Installation",
        description:
          "Interior and exterior door installation and replacement",
      },
      {
        icon: GripVertical,
        name: "Handrail Installation",
        description:
          "Secure and stylish handrails for stairs and walkways",
      },
    ],
  },
  {
    id: "plumbing-electrical",
    number: "02",
    title: "Plumbing & Electrical",
    image: "/img/plumbing.jpg",
    alt: "Plumbing and electrical services",
    services: [
      {
        icon: Wrench,
        name: "Plumbing Installation",
        description:
          "Faucet, sink, and fixture installation for kitchens and bathrooms",
      },
      {
        icon: Droplets,
        name: "Plumbing Repairs",
        description:
          "Fixing leaks, clogs, and other common plumbing issues",
      },
      {
        icon: Lightbulb,
        name: "Light Electrical Work",
        description:
          "Light fixture installation, switch and outlet replacement",
      },
      {
        icon: Droplets,
        name: "Gutter Installation",
        description:
          "New gutter systems to protect your home from water damage",
      },
      {
        icon: Droplets,
        name: "Gutter Cleaning",
        description:
          "Regular maintenance to keep gutters free of debris and functioning properly",
      },
    ],
  },
  {
    id: "outdoor-services",
    number: "03",
    title: "Outdoor Services",
    image: "/img/deck1.jpg",
    alt: "Outdoor deck and fence services",
    services: [
      {
        icon: Trees,
        name: "Yard Maintenance",
        description: "Regular lawn mowing and general yard upkeep",
      },
      {
        icon: Flower2,
        name: "Landscaping",
        description:
          "Design and implementation of beautiful outdoor spaces",
      },
      {
        icon: Trees,
        name: "Fence Installation",
        description:
          "Custom fence design and professional installation",
      },
      {
        icon: Hammer,
        name: "Deck Installation & Repair",
        description:
          "Building new decks and restoring existing outdoor living spaces",
      },
      {
        icon: Home,
        name: "House Cleaning",
        description:
          "Thorough cleaning services for homes of all sizes",
      },
    ],
  },
]
