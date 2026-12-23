import type { Metadata } from "next";
import { GallerySection } from "@/components/home/GallerySection";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore EDSPIR Academy's creative media gallery across filmmaking, cinematography, animation and editing.",
};

export default function GalleryPage() {
  return <GallerySection />;
}
