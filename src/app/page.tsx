import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Stack } from "@/components/Stack";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { OSS } from "@/components/OSS";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
export default function Page() {
  return <><Nav/><main><Hero/><About/><Experience/><Projects/><OSS/><Stack/><Education/><Contact/></main><Footer/></>;
}
