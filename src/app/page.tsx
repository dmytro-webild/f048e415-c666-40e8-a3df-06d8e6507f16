"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentyEight from '@/components/sections/feature/FeatureCardTwentyEight';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="mediumLargeSizeLargeTitles"
        background="noiseDiagonalGradient"
        cardStyle="gradient-radial"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="layered"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "New Arrivals",
          id: "new-arrivals",
        },
        {
          name: "Collection",
          id: "collection",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Ghazal Store"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "plain",
      }}
      title="Empowering Elegance"
      description="Discover curated luxury apparel designed for the modern woman who values sophistication and timeless style."
      kpis={[
        {
          value: "2024",
          label: "Collection",
        },
        {
          value: "100%",
          label: "Premium",
        },
        {
          value: "Exclusive",
          label: "Design",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Shop New Arrivals",
          href: "#new-arrivals",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-girl-stylish-white-suit-sits-white-cube-gallery_8353-10744.jpg?_wi=1"
      imageAlt="High fashion editorial lookbook"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/attractive-elegant-lady-white-suit-touches-hair-blonde-lady-skirt-jacket-blouse-poses-i_197531-33590.jpg",
          alt: "Elegant lady portrait",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-asian-woman-posing-autumn-clothes_23-2149071347.jpg",
          alt: "Asian woman autumn style",
        },
        {
          src: "http://img.b2bpic.net/free-photo/full-length-view-elegant-woman-trench-coat_197531-19709.jpg",
          alt: "Elegant trench coat model",
        },
        {
          src: "http://img.b2bpic.net/free-photo/blonde-girl-brown-polkadot-dress-preens-before-date-looking-mirror-her-bright-room_197531-25601.jpg",
          alt: "Blonde woman mirror reflection",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-brunette-woman-evening-dress-posing_176420-3748.jpg",
          alt: "Brunette evening dress model",
        },
      ]}
      avatarText="Join our community of over 10,000+ style enthusiasts."
      marqueeItems={[
        {
          type: "text",
          text: "Timeless Elegance",
        },
        {
          type: "text",
          text: "Sustainable Luxury",
        },
        {
          type: "text",
          text: "Modern Sophistication",
        },
        {
          type: "text",
          text: "Tailored Craftsmanship",
        },
        {
          type: "text",
          text: "Global Shipping",
        },
      ]}
    />
  </div>

  <div id="new-arrivals" data-section="new-arrivals">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "prod-1",
          name: "Silk Evening Dress",
          price: "$450",
          imageSrc: "http://img.b2bpic.net/free-photo/christmas-party-celebration-concept-full-length-shot-elegant-brunette-woman-stylish-dress_1258-155878.jpg",
        },
        {
          id: "prod-2",
          name: "Tailored Silk Blazer",
          price: "$520",
          imageSrc: "http://img.b2bpic.net/free-photo/fashion-portrait-young-elegant-woman_1328-2738.jpg",
        },
        {
          id: "prod-3",
          name: "Cashmere Knit Set",
          price: "$380",
          imageSrc: "http://img.b2bpic.net/free-photo/autumn-adventure-elements-composition_23-2148634129.jpg",
        },
        {
          id: "prod-4",
          name: "Silk Evening Dress II",
          price: "$450",
          imageSrc: "http://img.b2bpic.net/free-photo/beauty-woman-transparent-light-dress-ballerina-dancing-with-hands-up_633478-1268.jpg",
        },
        {
          id: "prod-5",
          name: "Tailored Silk Blazer II",
          price: "$520",
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-man-adjusts-sleeve-his-jacket_8353-9802.jpg",
        },
        {
          id: "prod-6",
          name: "Cashmere Knit Set II",
          price: "$380",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-dress-hat-standing-by-architecture_1303-9714.jpg",
        },
      ]}
      title="New Arrivals"
      description="Hand-picked pieces reflecting our latest vision of minimalist luxury."
    />
  </div>

  <div id="collection" data-section="collection">
      <FeatureCardTwentyEight
      textboxLayout="split-description"
      useInvertedBackground={true}
      features={[
        {
          id: "f1",
          title: "Silk Craftsmanship",
          subtitle: "Premium sourcing",
          category: "Quality",
          value: "Expert",
        },
        {
          id: "f2",
          title: "Modern Silhouettes",
          subtitle: "Tailored fit",
          category: "Design",
          value: "Modern",
        },
        {
          id: "f3",
          title: "Timeless Palette",
          subtitle: "Neutral tones",
          category: "Style",
          value: "Classic",
        },
      ]}
      title="The Aesthetic"
      description="Defined by clean silhouettes, premium fabrics, and unparalleled attention to detail."
    />
  </div>

  <div id="product-showcase" data-section="product-showcase">
      <PricingCardOne
      animationType="slide-up"
      textboxLayout="split-description"
      useInvertedBackground={false}
      plans={[
        {
          id: "p1",
          badge: "Essential",
          price: "$0",
          subtitle: "Standard shipping & care",
          features: [
            "Standard Packaging",
            "Standard Delivery",
          ],
        },
        {
          id: "p2",
          badge: "VIP",
          price: "$50",
          subtitle: "White-glove service",
          features: [
            "Luxury Gift Box",
            "Express Delivery",
            "Personal Note",
          ],
        },
      ]}
      title="Gifting & Experience"
      description="Enhance your shopping experience with our curated premium services."
    />
  </div>

  <div id="testimonial" data-section="testimonial">
      <TestimonialCardTwelve
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Amira Khan",
          imageSrc: "http://img.b2bpic.net/free-photo/confident-beautiful-young-businesswoman-looking-camera-head-shot-portrait_1163-4928.jpg",
        },
        {
          id: "2",
          name: "Layla Saeed",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-woman-talking-phone_23-2148415829.jpg",
        },
        {
          id: "3",
          name: "Zara Ibrahim",
          imageSrc: "http://img.b2bpic.net/free-photo/girl-warm-white-clothes_613910-10596.jpg",
        },
        {
          id: "4",
          name: "Noor Hassan",
          imageSrc: "http://img.b2bpic.net/free-photo/amazing-blonde-with-long-curly-hairstyle-natural-makeup-shooting-studio-fashion-magazine-wearing-black-party-dress-with-sparkles-high-heel-shoes-professional-model-gorgeous-lady_343629-244.jpg",
        },
        {
          id: "5",
          name: "Sarah Al-Farsi",
          imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-girl-smiling-sitting-floor-white-wall_176420-8544.jpg",
        },
      ]}
      cardTitle="Client Voices"
      cardTag="Testimonials"
      cardAnimation="blur-reveal"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="The Story of Ghazal"
      description="Born from a passion for timeless elegance, Ghazal Store creates garments that empower women to embrace their inner luxury and confidence through every season."
      bulletPoints={[
        {
          title: "Commitment",
          description: "Ethical and sustainable production.",
        },
        {
          title: "Design",
          description: "Curated for the modern lifestyle.",
        },
        {
          title: "Empowerment",
          description: "Designed by women, for women.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/minimalist-office-interior-design_23-2151826251.jpg"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "faq-1",
          title: "What is your return policy?",
          content: "We offer returns within 30 days of purchase in original condition.",
        },
        {
          id: "faq-2",
          title: "Do you offer worldwide shipping?",
          content: "Yes, we ship globally using premium logistics partners.",
        },
        {
          id: "faq-3",
          title: "How can I track my order?",
          content: "Once shipped, you will receive a tracking link via email.",
        },
      ]}
      title="Need Help?"
      description="Common questions about your shopping experience."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Get in Touch"
      description="Reach out to our styling experts for personalized assistance."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Your message",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-girl-stylish-white-suit-sits-white-cube-gallery_8353-10744.jpg?_wi=2"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Shop All",
              href: "#",
            },
            {
              label: "About Us",
              href: "#",
            },
          ],
        },
        {
          items: [
            {
              label: "Support",
              href: "#",
            },
            {
              label: "FAQs",
              href: "#faq",
            },
          ],
        },
      ]}
      logoText="Ghazal Store"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
