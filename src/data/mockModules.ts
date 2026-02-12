import { Module } from "@/types/module";
import { mockContent } from "./mockContent";

// Helper to strip the `type` field from content items for use as step content
const getContentById = (id: number) => {
  const item = mockContent.find((c) => c.id === id);
  if (!item) return null;
  const { type, ...rest } = item;
  return rest;
};

export const mockModules: Module[] = [
  {
    id: 1,
    title: "Fire Safety Basics",
    description: "Learn the fundamentals of fire safety in the workplace, including fire prevention, emergency procedures, and proper use of fire extinguishers.",
    isPreset: true,
    isPublished: true,
    isGlobal: true,
    steps: [
      { type: "video", order: 1, isAvailable: true, content: getContentById(1)! as any },
      { type: "pdf", order: 2, isAvailable: true, content: getContentById(6)! as any },
    ],
    createdAt: "2024-06-15T00:00:00Z",
    updatedAt: "2025-01-10T00:00:00Z",
  },
  {
    id: 2,
    title: "OSHA Hazard Communication",
    description: "Comprehensive training on OSHA's Hazard Communication Standard (HazCom), covering chemical labeling, safety data sheets, and employee training requirements.",
    isPreset: true,
    isPublished: true,
    isGlobal: false,
    steps: [
      { type: "pdf", order: 1, isAvailable: true, content: getContentById(2)! as any },
    ],
    createdAt: "2024-05-20T00:00:00Z",
    updatedAt: "2025-01-05T00:00:00Z",
  },
  {
    id: 3,
    title: "PPE Requirements",
    description: "Understanding personal protective equipment requirements, proper selection, use, and maintenance of PPE in various work environments.",
    isPreset: true,
    isPublished: true,
    isGlobal: true,
    steps: [
      { type: "video", order: 1, isAvailable: true, content: getContentById(3)! as any },
      { type: "pdf", order: 2, isAvailable: true, content: getContentById(8)! as any },
      { type: "video", order: 3, isAvailable: false, content: getContentById(7)! as any },
    ],
    createdAt: "2024-04-10T00:00:00Z",
    updatedAt: "2024-12-20T00:00:00Z",
  },
  {
    id: 4,
    title: "Electrical Safety",
    description: "Essential electrical safety practices for non-electrical workers, including lockout/tagout procedures and recognizing electrical hazards.",
    isPreset: true,
    isPublished: false,
    isGlobal: false,
    steps: [
      { type: "pdf", order: 1, isAvailable: false, content: getContentById(4)! as any },
      { type: "video", order: 2, isAvailable: false, content: getContentById(9)! as any },
    ],
    createdAt: "2025-01-08T00:00:00Z",
    updatedAt: "2025-01-08T00:00:00Z",
  },
  {
    id: 5,
    title: "Ladder Safety 2026",
    description: "Updated ladder safety guidelines for 2026, covering proper ladder selection, inspection, setup, and safe climbing techniques.",
    isPreset: true,
    isPublished: true,
    isGlobal: false,
    steps: [
      { type: "video", order: 1, isAvailable: true, content: getContentById(5)! as any },
    ],
    createdAt: "2025-01-02T00:00:00Z",
    updatedAt: "2025-01-12T00:00:00Z",
  },
  {
    id: 6,
    title: "Chemical Handling",
    description: "Safe handling, storage, and disposal of hazardous chemicals in the workplace, including spill response procedures.",
    isPreset: true,
    isPublished: false,
    isGlobal: false,
    steps: [
      { type: "video", order: 1, isAvailable: true, content: getContentById(11)! as any },
      { type: "pdf", order: 2, isAvailable: true, content: getContentById(6)! as any },
      { type: "pdf", order: 3, isAvailable: false, content: getContentById(12)! as any },
    ],
    createdAt: "2024-03-15T00:00:00Z",
    updatedAt: "2024-11-30T00:00:00Z",
  },
];
