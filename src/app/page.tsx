"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import ContactText from '@/components/sections/contact/ContactText';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Sparkles, Zap, Shield, Heart, SearchCheck, Wrench, Rocket, TrendingUp, HelpCircle } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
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
        { label: "Google Business Profiles", href: "/services#gbp" },
        { label: "Local SEO", href: "/services#seo" },
        { label: "Reputation Management", href: "/services#reputation" },
        { label: "Automation & AI", href: "/services#automation" },
      ],
    },
    {
      items: [
        { label: "Restaurants", href: "/industries#restaurants" },
        { label: "Local Services", href: "/industries#services" },
        { label: "SMBs", href: "/industries#smb" },
        { label: "Case Studies", href: "/case-studies" },
      ],
    },
    {
      items: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
        { label: "Blog", href: "/blog" },
        { label: "Resources", href: "/resources" },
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
          button={{ text: "Book A Call", href: "#contact" }}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero" className="relative min-h-screen">
        <HeroOverlay
          title="Be Seen. Get Chosen."
          description="We automate your visibility and follow-up so your business gets more calls, more orders, and more 5-star momentum."
          tag="For Restaurants & Local SMBs"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            { text: "Book A Call", href: "#contact" },
            { text: "See Services", href: "#services" },
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/multi-ethnic-business-team-sitting-table-office-center-speaking-about-project-meeting-broadroom_482257-5077.jpg"
          imageAlt="marketing automation dashboard digital strategy technology interface business growth analytics"
          textPosition="bottom-left"
          showBlur={true}
          showDimOverlay={false}
        />
      </div>

      <div id="services" data-section="services" className="py-20 bg-gradient-to-b">
        <FeatureCardThree
          features={[
            {
              id: "01",              title: "Google Business Profile Optimization",              description: "Maximize visibility with optimized posts, categories, photos, Q&A management, and service listings to get found by local customers.",              imageSrc: "http://img.b2bpic.net/free-photo/navigate-android-touch-wooden-social-illustrative_1421-365.jpg",              imageAlt: "Google Business Profile local search optimization business listing map interface search results"
            },
            {
              id: "02",              title: "Reputation Management",              description: "Monitor reviews across platforms and leverage AI-assisted replies to build trust and respond to feedback instantly.",              imageSrc: "http://img.b2bpic.net/free-photo/collage-customer-experience-concept_23-2149367144.jpg",              imageAlt: "review management customer feedback ratings stars testimonials reputation"
            },
            {
              id: "03",              title: "Local SEO",              description: "Strategic keyword targeting, citation building, and on-page optimization to dominate local search results.",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-people-working-from-home_23-2149173354.jpg",              imageAlt: "local SEO optimization keyword strategy search ranking local business citations"
            },
            {
              id: "04",              title: "Website & Landing Page Builds",              description: "Conversion-focused websites and landing pages designed to turn visitors into leads and customers.",              imageSrc: "http://img.b2bpic.net/free-vector/colorful-gradient-landing-page-template_52683-17471.jpg",              imageAlt: "web design conversion landing page responsive website digital design user interface"
            },
            {
              id: "05",              title: "Automation & AI",              description: "Intelligent lead capture, follow-up automation, CRM integration, and SMS/email workflows that work 24/7.",              imageSrc: "http://img.b2bpic.net/free-vector/marketing-automation-background_23-2148007435.jpg",              imageAlt: "artificial intelligence automation lead capture workflow CRM integration email automation AI technology"
            },
            {
              id: "06",              title: "Ads Management",              description: "Strategic Meta and Google Ads campaigns optimized for maximum ROI and customer acquisition.",              imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-working-laptop_53876-163211.jpg",              imageAlt: "digital advertising Meta ads Google ads PPC campaign paid advertising ad strategy"
            },
          ]}
          title="What We Do"
          description="Our core services built to drive results for your business"
          tag="Services"
          tagIcon={Zap}
          tagAnimation="slide-up"
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="trust" data-section="trust" className="py-16">
        <SocialProofOne
          title="Why Choose Honu Logic"
          description="We're committed to delivering measurable ROI through intelligent automation and proven strategies."
          tag="Trust Builders"
          tagIcon={Shield}
          tagAnimation="slide-up"
          names={[
            "ROI-Focused Strategies",            "24/7 Automation",            "Expert Local Knowledge",            "Transparent Reporting",            "Dedicated Support",            "Results-Driven Approach",            "Cutting-Edge Tools"
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          speed={40}
          showCard={true}
        />
      </div>

      <div id="process" data-section="process" className="py-20">
        <MetricCardOne
          metrics={[
            {
              id: "1",              value: "1",              title: "Discover",              description: "We audit your current presence, analyze competitors, and identify growth opportunities.",              icon: SearchCheck,
            },
            {
              id: "2",              value: "2",              title: "Build",              description: "We implement optimized systems, automate workflows, and create conversion-focused assets.",              icon: Wrench,
            },
            {
              id: "3",              value: "3",              title: "Launch",              description: "We activate your campaigns, publish your profiles, and get your systems live and running.",              icon: Rocket,
            },
            {
              id: "4",              value: "4",              title: "Optimize",              description: "We monitor performance, refine strategies, and continuously improve your ROI.",              icon: TrendingUp,
            },
          ]}
          title="Our Process"
          description="A proven framework that delivers visibility, engagement, and growth"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="testimonials" data-section="testimonials" className="py-20">
        <TestimonialCardTwelve
          testimonials={[
            {
              id: "1",              name: "Maria Garcia",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-waitress-standing-with-arms-crossed_107420-12323.jpg",              imageAlt: "restaurant owner portrait professional headshot business woman entrepreneur confident smile"
            },
            {
              id: "2",              name: "James Chen",              imageSrc: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg?_wi=1",              imageAlt: "business man portrait professional headshot entrepreneur male business professional confident expression"
            },
            {
              id: "3",              name: "Sarah Williams",              imageSrc: "http://img.b2bpic.net/free-photo/business-lady-looking-copyspace-with-interest_1262-2957.jpg",              imageAlt: "business woman headshot professional portrait entrepreneur female business professional confident smile"
            },
            {
              id: "4",              name: "David Rodriguez",              imageSrc: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg?_wi=2",              imageAlt: "male business portrait professional headshot entrepreneur business man confident expression"
            },
            {
              id: "5",              name: "Amanda Lee",              imageSrc: "http://img.b2bpic.net/free-photo/happy-professional_1098-12931.jpg",              imageAlt: "woman professional portrait business headshot entrepreneur female business professional confident smile"
            },
            {
              id: "6",              name: "Michael Thompson",              imageSrc: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg?_wi=3",              imageAlt: "professional man portrait business headshot entrepreneur male business professional confident expression"
            },
          ]}
          cardTitle="Over 500+ restaurants and local businesses trust Honu Logic to automate their growth"
          cardTag="See what our clients say"
          cardTagIcon={Heart}
          cardAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="faq" data-section="faq" className="py-20">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Everything you need to know about our services, pricing, and process"
          tag="Help & Support"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          faqs={[
            {
              id: "1",              title: "What industries do you serve?",              content: "We specialize in restaurants, local service businesses (plumbers, contractors, salons, cleaning services), and other SMBs in the U.S. market. Our strategies are tailored to drive foot traffic, online orders, and service bookings."
            },
            {
              id: "2",              title: "How long before we see results?",              content: "Most clients see initial traction within 4-6 weeks. Google Business Profile improvements and local SEO refinements typically show results faster. Paid ads and automation workflows compound over time for accelerated growth."
            },
            {
              id: "3",              title: "Do you handle Google Business Profile reviews?",              content: "Yes. We monitor reviews across all platforms, respond using AI-assisted replies, and implement systems to encourage more 5-star feedback from satisfied customers."
            },
            {
              id: "4",              title: "What does your pricing model look like?",              content: "We offer flexible engagement models: service packages, performance-based pricing, or retainer agreements. All pricing is transparent with no hidden fees. We'll discuss what works best for your business goals."
            },
            {
              id: "5",              title: "Will you build us a new website?",              content: "Yes. We create conversion-focused websites and landing pages optimized for mobile, SEO, and lead capture. Whether you need a full rebuild or optimization of your existing site, we can help."
            },
            {
              id: "6",              title: "What's included in your automation services?",              content: "Our automation covers lead capture forms, email/SMS workflows, CRM integration, follow-up sequences, and appointment scheduling. We set up AI-assisted systems that work around the clock to nurture and convert leads."
            },
            {
              id: "7",              title: "Do you manage Meta and Google Ads?",              content: "Yes. We run strategic paid campaigns on Meta (Facebook/Instagram) and Google (Search/Display) optimized for your target audience and business goals. All campaigns are performance-tracked and continuously refined."
            },
            {
              id: "8",              title: "How do you measure ROI?",              content: "We provide transparent reporting on calls booked, leads captured, conversion rates, ad spend ROI, and revenue impact. You'll have clear visibility into what's working and the value we're delivering."
            },
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
          animationType="smooth"
        />
      </div>

      <div id="contact" data-section="contact" className="py-24">
        <ContactText
          text="Ready to automate your visibility and get more calls? Let's talk about your growth strategy and show you how Honu Logic can transform your business."
          animationType="entrance-slide"
          buttons={[
            { text: "Book A Call", href: "/contact" },
            { text: "Start Your Free Audit", href: "/contact" },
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
