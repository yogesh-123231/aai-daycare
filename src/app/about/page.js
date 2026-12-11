/**
 * About us page (URL: /about). Only arranges components.
 * Menu entry: src/data/navigation.js
 */
import PagePlaceholder from "@/components/ui/PagePlaceholder";

export const metadata = { title: "About us" };

export default function AboutPage() {
  return <PagePlaceholder title="About us" section="/about" />;
}
