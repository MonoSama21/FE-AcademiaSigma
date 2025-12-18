import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import FeaturedCourses from "@/components/home/FeaturedCourses";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Testimonials from "@/components/home/Testimonials";
import CallToAction from "@/components/home/CallToAction";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <FeaturedCourses />
      <WhyChooseUs />
      <Testimonials />
      <CallToAction />
    </>
  );
}
