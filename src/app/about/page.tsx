"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import ContactText from '@/components/sections/contact/ContactText';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Zap } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  const navItems = [
    { name: "Services", id: "services" },
    { name: "Industries", id: "industries" },
    { name: "About", id: "about" },
    { name: "Contact", id: "contact" },
  ];

  const footerColumns = [
    {
      items: [
        { label: "Services", href: "/services" },
        { label: "Industries", href: "/industries" },
        { label: "About Us", href: "/about" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      items: [
        { label: "Google Business Profiles", href: "/services" },
        { label: "Local SEO", href: "/services" },
        { label: "Reputation Management", href: "/services" },
        { label: "Automation & AI", href: "/services" },
      ],
    },
    {
      items: [
        { label: "Restaurants", href: "/industries" },
        { label: "Local Services", href: "/industries" },
        { label: "SMBs", href: "/industries" },
        { label: "Case Studies", href: "/industries" },
      ],
    },
    {
      items: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
        { label: "Blog", href: "#" },
        { label: "Resources", href: "#" },
      ],
    },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="smallMedium"
      sizing="mediumLargeSizeMediumTitles"
      background="blurBottom"
      cardStyle="gradient-bordered"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="layered"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Honu Logic"
          navItems={navItems}
          button={{ text: "Book A Call", href: "/contact" }}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero" className="relative min-h-screen">
        <HeroOverlay
          title="About Honu Logic"
          description="We're a team of marketing automation specialists passionate about helping local businesses get seen, get chosen, and grow sustainably"
          tag="Our Story"
          tagIcon={Zap}
          tagAnimation="slide-up"
          buttons={[
            { text: "Work With Us", href: "/contact" },
            { text: "See Our Services", href: "/services" },
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/multi-ethnic-business-team-sitting-table-office-center-speaking-about-project-meeting-broadroom_482257-5077.jpg?_wi=4"
          imageAlt="marketing automation dashboard digital strategy technology interface business growth analytics"
          textPosition="bottom-left"
          showBlur={true}
          showDimOverlay={false}
        />
      </div>

      <div id="values" data-section="values" className="py-20 bg-gradient-to-b">
        <FeatureCardThree
          features={[
            {
              id: "01",
              title: "ROI-Focused Mission",
              description: "Every strategy we implement is designed to deliver measurable results—more calls, more orders, more revenue for your business.",
              imageSrc: "http://img.b2bpic.net/free-photo/navigate-android-touch-wooden-social-illustrative_1421-365.jpg?_wi=4",
              imageAlt: "Google Business Profile local search optimization business listing map interface search results",
            },
            {
              id: "02",
              title: "Transparent Partnership",
              description: "We believe in clear communication, honest reporting, and genuine partnership. You'll always know what we're doing and why.",
              imageSrc: "http://img.b2bpic.net/free-photo/collage-customer-experience-concept_23-2149367144.jpg?_wi=4",
              imageAlt: "review management customer feedback ratings stars testimonials reputation",
            },
            {
              id: "03",
              title: "Continuous Innovation",
              description: "We stay ahead of algorithm changes, emerging tools, and market trends to ensure your business remains competitive and visible.",
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-people-working-from-home_23-2149173354.jpg?_wi=4",
              imageAlt: "local SEO optimization keyword strategy search ranking local business citations",
            },
          ]}
          title="Our Core Values"
          description="The principles that guide every decision and strategy we create"
          tag="What We Stand For"
          tagIcon={Zap}
          tagAnimation="slide-up"
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact" className="py-24">
        <ContactText
          text="Join hundreds of businesses that trust Honu Logic to automate their growth. Let's create something amazing together."
          animationType="entrance-slide"
          buttons={[
            { text: "Start Your Journey", href: "/contact" },
            { text: "Learn More", href: "/services" },
          ]}
          background={{ variant: "plain" }}
          useInvertedBackground={true}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Honu Logic"
          columns={footerColumns}
        />
      </div>
    </ThemeProvider>
  );
}