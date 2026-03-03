"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import ContactText from '@/components/sections/contact/ContactText';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Zap } from 'lucide-react';
import Link from 'next/link';

export default function IndustriesPage() {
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
          title="Industries We Serve"
          description="Specialized marketing automation solutions designed for restaurants, local service businesses, and SMBs across the United States"
          tag="Local Business Experts"
          tagIcon={Zap}
          tagAnimation="slide-up"
          buttons={[
            { text: "Get Started", href: "/contact" },
            { text: "Free Audit", href: "/contact" },
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/multi-ethnic-business-team-sitting-table-office-center-speaking-about-project-meeting-broadroom_482257-5077.jpg?_wi=3"
          imageAlt="marketing automation dashboard digital strategy technology interface business growth analytics"
          textPosition="bottom-left"
          showBlur={true}
          showDimOverlay={false}
        />
      </div>

      <div id="industries-detail" data-section="industries-detail" className="py-20 bg-gradient-to-b">
        <FeatureCardThree
          features={[
            {
              id: "01",
              title: "Restaurants & Food Service",
              description: "Drive foot traffic, increase online orders, and build reputation through strategic Google Business Profile optimization and local SEO.",
              imageSrc: "http://img.b2bpic.net/free-photo/navigate-android-touch-wooden-social-illustrative_1421-365.jpg?_wi=3",
              imageAlt: "Google Business Profile local search optimization business listing map interface search results",
            },
            {
              id: "02",
              title: "Local Service Businesses",
              description: "Plumbers, contractors, salons, cleaning services—get more qualified leads through automation and targeted local marketing strategies.",
              imageSrc: "http://img.b2bpic.net/free-photo/collage-customer-experience-concept_23-2149367144.jpg?_wi=3",
              imageAlt: "review management customer feedback ratings stars testimonials reputation",
            },
            {
              id: "03",
              title: "Small & Medium Enterprises",
              description: "Scale your business with intelligent automation, local visibility strategies, and data-driven marketing that generates measurable ROI.",
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-people-working-from-home_23-2149173354.jpg?_wi=3",
              imageAlt: "local SEO optimization keyword strategy search ranking local business citations",
            },
          ]}
          title="Industries We Specialize In"
          description="Proven strategies tailored to each industry's unique growth challenges"
          tag="Vertical Focus"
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
          text="Ready to grow your business? Learn how Honu Logic helps companies in your industry achieve breakthrough results."
          animationType="entrance-slide"
          buttons={[
            { text: "Schedule A Call", href: "/contact" },
            { text: "See Case Studies", href: "/" },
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