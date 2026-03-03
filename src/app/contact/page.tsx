"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import ContactText from '@/components/sections/contact/ContactText';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Zap, HelpCircle } from 'lucide-react';
import Link from 'next/link';

export default function ContactPage() {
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
          title="Let's Talk Growth"
          description="Schedule your free consultation with our marketing experts and discover how Honu Logic can transform your business"
          tag="Ready to Start?"
          tagIcon={Zap}
          tagAnimation="slide-up"
          buttons={[
            { text: "Book A Call Now", href: "#contact" },
            { text: "Send Us A Message", href: "#contact" },
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/multi-ethnic-business-team-sitting-table-office-center-speaking-about-project-meeting-broadroom_482257-5077.jpg?_wi=5"
          imageAlt="marketing automation dashboard digital strategy technology interface business growth analytics"
          textPosition="bottom-left"
          showBlur={true}
          showDimOverlay={false}
        />
      </div>

      <div id="contact-cta" data-section="contact-cta" className="py-24">
        <ContactText
          text="Ready to automate your visibility and get more calls? Let's talk about your growth strategy and show you how Honu Logic can transform your business."
          animationType="entrance-slide"
          buttons={[
            { text: "Schedule Consultation", href: "#" },
            { text: "Get Free Audit", href: "#" },
          ]}
          background={{ variant: "plain" }}
          useInvertedBackground={true}
        />
      </div>

      <div id="faq" data-section="faq" className="py-20">
        <FaqDouble
          faqs={[
            {
              id: "1",
              title: "What industries do you serve?",
              content: "We specialize in restaurants, local service businesses (plumbers, contractors, salons, cleaning services), and other SMBs in the U.S. market. Our strategies are tailored to drive foot traffic, online orders, and service bookings.",
            },
            {
              id: "2",
              title: "How long before we see results?",
              content: "Most clients see initial traction within 4-6 weeks. Google Business Profile improvements and local SEO refinements typically show results faster. Paid ads and automation workflows compound over time for accelerated growth.",
            },
            {
              id: "3",
              title: "Do you handle Google Business Profile reviews?",
              content: "Yes. We monitor reviews across all platforms, respond using AI-assisted replies, and implement systems to encourage more 5-star feedback from satisfied customers.",
            },
            {
              id: "4",
              title: "What does your pricing model look like?",
              content: "We offer flexible engagement models: service packages, performance-based pricing, or retainer agreements. All pricing is transparent with no hidden fees. We'll discuss what works best for your business goals.",
            },
            {
              id: "5",
              title: "Will you build us a new website?",
              content: "Yes. We create conversion-focused websites and landing pages optimized for mobile, SEO, and lead capture. Whether you need a full rebuild or optimization of your existing site, we can help.",
            },
            {
              id: "6",
              title: "What's included in your automation services?",
              content: "Our automation covers lead capture forms, email/SMS workflows, CRM integration, follow-up sequences, and appointment scheduling. We set up AI-assisted systems that work around the clock to nurture and convert leads.",
            },
            {
              id: "7",
              title: "Do you manage Meta and Google Ads?",
              content: "Yes. We run strategic paid campaigns on Meta (Facebook/Instagram) and Google (Search/Display) optimized for your target audience and business goals. All campaigns are performance-tracked and continuously refined.",
            },
            {
              id: "8",
              title: "How do you measure ROI?",
              content: "We provide transparent reporting on calls booked, leads captured, conversion rates, ad spend ROI, and revenue impact. You'll have clear visibility into what's working and the value we're delivering.",
            },
          ]}
          title="Frequently Asked Questions"
          description="Everything you need to know about our services, pricing, and process"
          tag="Help & Support"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
          animationType="smooth"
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