"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroSplitAvatars from '@/components/sections/hero/HeroSplitAvatars';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import MetricCardSix from '@/components/sections/metrics/MetricCardSix';
import FaqBase from '@/components/sections/faq/FaqBase';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import { Sparkles, Star, Award, ThumbsUp, Building2, Clock } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="medium"
      sizing="largeSizeMediumTitles"
      background="aurora"
      cardStyle="accent-corner-border"
      primaryButtonStyle="layered-depth"
      secondaryButtonStyle="layered"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="Luxe Hotels"
          navItems={[
            { name: "Rooms", id: "rooms" },
            { name: "Amenities", id: "amenities" },
            { name: "Guests Say", id: "testimonials" },
            { name: "FAQs", id: "faq" },
            { name: "Contact", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitAvatars
          title="Experience Luxury Like Never Before"
          description="Step into a world of elegance and comfort. Our five-star hotel offers world-class amenities, breathtaking views, and impeccable service for your perfect getaway."
          tag="Premium Stay"
          tagIcon={Sparkles}
          avatars={[
            { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1766107409057-81zzd48w.jpg", alt: "Guest Maria" },
            { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1766107409978-rz421n69.jpg", alt: "Guest John" },
            { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1766107411146-gsvglbb4.jpg", alt: "Guest Sarah" },
            { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1766107412008-x92zzirj.jpg", alt: "Guest David" }
          ]}
          avatarText="Join 5,000+ satisfied guests this year"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1766107403591-g1aijn45.jpg"
          imageAlt="Luxury hotel lobby with modern design"
          imagePosition="right"
          buttons={[
            { text: "Book Now", href: "contact" },
            { text: "Explore Rooms", href: "rooms" }
          ]}
        />
      </div>

      <div id="rooms" data-section="rooms">
        <ProductCardThree
          title="Our Room Collection"
          description="Choose from our carefully curated selection of luxurious rooms and suites, each designed for maximum comfort and style."
          tag="Available Now"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          products={[
            {
              id: "standard",
              name: "Standard Room",
              price: "$129/night",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1766107404569-65p71ufl.jpg",
              imageAlt: "Standard room with queen bed",
              initialQuantity: 1
            },
            {
              id: "deluxe",
              name: "Deluxe Suite",
              price: "$249/night",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1766107404569-65p71ufl.jpg",
              imageAlt: "Deluxe suite with king bed",
              initialQuantity: 1
            },
            {
              id: "penthouse",
              name: "Penthouse Suite",
              price: "$499/night",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1766107404569-65p71ufl.jpg",
              imageAlt: "Penthouse suite with city views",
              initialQuantity: 1
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          containerStyle="default"
        />
      </div>

      <div id="amenities" data-section="amenities">
        <FeatureCardEight
          title="World-Class Amenities"
          description="Discover our comprehensive range of facilities designed to enhance your stay with elegance and convenience."
          tag="Facilities"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          features={[
            {
              id: 1,
              title: "Luxury Spa",
              description: "Rejuvenate your mind and body with our full-service spa offering treatments from around the world.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1766107405421-fau0rpo2.jpg"
            },
            {
              id: 2,
              title: "Fine Dining",
              description: "Savor exquisite cuisine prepared by our award-winning chefs in an intimate atmosphere.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1766107406270-4zlibvc4.jpg"
            },
            {
              id: 3,
              title: "Olympic Pool",
              description: "Swim and relax in our heated outdoor pool with panoramic city views.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1766107407052-6gr9ge46.jpg"
            },
            {
              id: 4,
              title: "Fitness Center",
              description: "Stay energized with state-of-the-art equipment and professional training services.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1766107407962-ybtxc311.jpg"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwelve
          testimonials={[
            { id: "1", name: "Maria Johnson", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1766107409057-81zzd48w.jpg", imageAlt: "Maria Johnson" },
            { id: "2", name: "John Smith", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1766107409978-rz421n69.jpg", imageAlt: "John Smith" },
            { id: "3", name: "Sarah Williams", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1766107411146-gsvglbb4.jpg", imageAlt: "Sarah Williams" },
            { id: "4", name: "David Brown", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1766107412008-x92zzirj.jpg", imageAlt: "David Brown" },
            { id: "5", name: "Emma Davis", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1766107412879-bj96fy4t.jpg", imageAlt: "Emma Davis" },
            { id: "6", name: "Michael Wilson", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1766107413547-jjpkxzlx.jpg", imageAlt: "Michael Wilson" }
          ]}
          cardTitle="Guests consistently rate us 5 stars for exceptional service and unforgettable experiences"
          cardTag="Guest Reviews"
          cardTagIcon={Star}
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardSix
          title="Why Choose Luxe Hotels"
          description="Our proven track record of excellence and guest satisfaction"
          tag="Industry Leaders"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          metrics={[
            { id: "1", value: "25", tag: "Years", tagIcon: Award, title: "of Excellence in Hospitality" },
            { id: "2", value: "98%", tag: "Satisfaction", tagIcon: ThumbsUp, title: "Guest Satisfaction Rate" },
            { id: "3", value: "500+", tag: "Rooms", tagIcon: Building2, title: "Luxurious Accommodations" },
            { id: "4", value: "24/7", tag: "Service", tagIcon: Clock, title: "Concierge & Support" }
          ]}
          gridVariant="four-items-2x2-equal-grid"
          animationType="slide-up"
          containerStyle="default"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqBase
          title="Frequently Asked Questions"
          description="Find answers to common questions about your stay with us"
          tag="Help & Support"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          faqs={[
            {
              id: "1",
              title: "What is your cancellation policy?",
              content: "We offer free cancellation up to 48 hours before arrival. Cancellations made within 48 hours may incur a one-night room charge."
            },
            {
              id: "2",
              title: "Do you offer airport transfers?",
              content: "Yes, we provide complimentary airport transfers for all guests. Please arrange pickup details at check-in or contact our concierge in advance."
            },
            {
              id: "3",
              title: "What time is check-in and check-out?",
              content: "Standard check-in is at 3:00 PM and check-out is at 11:00 AM. Early check-in and late check-out are available upon request."
            },
            {
              id: "4",
              title: "Do you have pet-friendly rooms?",
              content: "Yes, select rooms are pet-friendly with a non-refundable pet fee of $50 per stay. Dogs and cats are welcome."
            },
            {
              id: "5",
              title: "What dining options are available?",
              content: "We offer three on-site restaurants, a rooftop bar, room service, and a breakfast buffet included with select room types."
            },
            {
              id: "6",
              title: "Is WiFi included in the room rate?",
              content: "Complimentary high-speed WiFi is included with all room bookings throughout the hotel."
            }
          ]}
          animationType="smooth"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Reserve Your Stay"
          description="Book your perfect getaway today. Our team is ready to help you create an unforgettable experience at Luxe Hotels."
          useInvertedBackground="noInvert"
          inputs={[
            { name: "name", type: "text", placeholder: "Full Name", required: true },
            { name: "email", type: "email", placeholder: "Email Address", required: true },
            { name: "checkIn", type: "date", placeholder: "Check-in Date", required: true },
            { name: "checkOut", type: "date", placeholder: "Check-out Date", required: true }
          ]}
          textarea={{ name: "message", placeholder: "Special requests or questions...", rows: 4, required: false }}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1766107414316-j3144ebn.jpg"
          imageAlt="Hotel exterior at night"
          mediaPosition="right"
          buttonText="Complete Booking"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1766107415287-klls66t3.jpg"
          imageAlt="Hotel rooftop at sunset"
          logoText="Luxe Hotels"
          copyrightText="© 2024 Luxe Hotels. All rights reserved."
          columns={[
            {
              title: "Discover",
              items: [
                { label: "Our Rooms", href: "rooms" },
                { label: "Amenities", href: "amenities" },
                { label: "Dining", href: "#" },
                { label: "Events", href: "#" }
              ]
            },
            {
              title: "Contact",
              items: [
                { label: "Reservations", href: "contact" },
                { label: "Phone: +1 (555) 123-4567", href: "#" },
                { label: "Email: stay@luxehotels.com", href: "#" },
                { label: "Address: 123 Hotel Drive, City", href: "#" }
              ]
            },
            {
              title: "Company",
              items: [
                { label: "About Us", href: "#" },
                { label: "Careers", href: "#" },
                { label: "Blog", href: "#" },
                { label: "Loyalty Program", href: "#" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}