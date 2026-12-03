import {
  Blinds,
  DoorOpen,
  Droplets,
  Fan,
  Grid2x2,
  Lamp,
  Layers,
  Lightbulb,
  Paintbrush,
  PaintRoller,
  Trash2,
  Trees,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const company = {
  name: "South Breeze",
  legalName: "South Breeze LLC",
  tagline: "Property Maintenance & Preservation",
  phoneDisplay: "(380) 220-6990",
  phoneHref: "tel:+13802206990",
  clientEmail: "partnership@southbreezeus.com",
  vendorEmail: "vendor@southbreezeus.com",
  addressLines: ["1121 Worthington Woods Blvd #3034", "Columbus, OH 43085"],
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=1121+Worthington+Woods+Blvd+%233034%2C+Columbus%2C+OH+43085",
  facebookUrl: "https://www.facebook.com/SouthBreeze1",
} as const;

export type Service = {
  name: string;
  summary: string;
  icon: LucideIcon;
  items: string[];
};

const s = (name: string, summary: string, icon: LucideIcon, items: string[]): Service => ({
  name,
  summary,
  icon,
  items,
});

const handyman = s("Handyman", "General repairs and maintenance", Wrench, [
  "General repairs",
  "Drywall patching",
  "Minor carpentry",
  "Property inspections",
]);
const hvac = s("HVAC", "Installation, repair, and system maintenance", Fan, [
  "System installation",
  "Repair & maintenance",
  "Filter replacement",
  "Thermostat setup",
]);
const interior = s("Interior Painting", "Professional interior finishing", PaintRoller, [
  "Wall painting",
  "Trim & baseboard",
  "Cabinet refinishing",
  "Accent walls",
]);
const exterior = s("Exterior Painting", "Durable exterior protection", Paintbrush, [
  "Siding painting",
  "Deck staining",
  "Pressure washing prep",
  "Weather-resistant coatings",
]);
const doors = s("Doors", "Repair, installation, and alignment", DoorOpen, [
  "Installation & alignment",
  "Hardware replacement",
  "Frame repair",
  "Weatherstripping",
]);
const rollups = s("Roll-Ups & Grills", "Secure access solutions", Blinds, [
  "Security gate installation",
  "Roll-up door repair",
  "Access solutions",
  "Lock replacements",
]);
const glass = s("Glass", "Window and glass replacement", Grid2x2, [
  "Window replacement",
  "Glass pane repair",
  "Screen repair",
  "Mirror installation",
]);
const flooring = s("Flooring", "Installation and repair", Layers, [
  "Hardwood installation",
  "Tile work",
  "Vinyl & laminate",
  "Carpet replacement",
]);
const electrical = s("Electrical", "Safe and reliable electrical work", Zap, [
  "Panel upgrades",
  "Outlet installation",
  "Wiring repair",
  "Code compliance",
]);
const plumbing = s("Plumbing", "Leak fixes and system repairs", Droplets, [
  "Leak detection & repair",
  "Fixture installation",
  "Drain clearing",
  "Water heater service",
]);
const signage = s("Signage & Lighting", "Exterior and interior lighting solutions", Lightbulb, [
  "Exterior lighting",
  "Sign installation",
  "Pathway lights",
  "Security lighting",
]);
const fixtures = s("Fixtures", "Installation and replacement services", Lamp, [
  "Light fixture installation",
  "Fan installation",
  "Hardware mounting",
  "Towel bars & shelves",
]);
const trashOut = s("Trash Out", "Property cleanout and debris removal", Trash2, [
  "Property cleanouts",
  "Debris removal",
  "Junk hauling",
  "Move-out cleaning",
]);
const landscaping = s("Landscaping", "Lawn care and outdoor maintenance", Trees, [
  "Lawn mowing & edging",
  "Bush & tree trimming",
  "Seasonal cleanup",
  "Mulching & bed care",
]);

export const services: Service[] = [
  handyman,
  hvac,
  interior,
  exterior,
  doors,
  rollups,
  glass,
  flooring,
  electrical,
  plumbing,
  signage,
  fixtures,
  trashOut,
  landscaping,
];

export const serviceGroups = [
  { title: "Repairs & Maintenance", image: "electrician", services: [handyman, doors, fixtures, rollups] },
  { title: "Mechanical & Utilities", image: "plumber", services: [hvac, electrical, plumbing] },
  { title: "Finishes & Improvements", image: "painter", services: [interior, exterior, flooring, glass] },
  { title: "Visibility & Safety", image: "flooring", services: [signage, trashOut, landscaping] },
] as const;
