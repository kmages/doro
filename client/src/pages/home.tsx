import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, ArrowRight, Menu, X } from "lucide-react";
import { SiApple, SiGoogleplay } from "react-icons/si";
import { motion, AnimatePresence } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const testimonials = [
  {
    quote: "Doro Mind was the first real human care that we received since we were plunged into this tragedy. We had been hitting every wall with lack of communication and lack of availability and resources. We were so alone and clueless. We so appreciate being able to speak with knowledgeable, hopeful, caring people who infused hope into the situation. We are so grateful.",
    service: "Doro Compass",
    author: "Member"
  },
  {
    quote: "The support and care from the Doro Mind Team has been so valuable to our family. After five years of hitting so many obstacles and brick walls, we finally feel like there is hope for our son.",
    service: "Doro Care",
    author: "Member"
  },
  {
    quote: "I called 32 psychiatrists in my area and NONE of them were willing to take on a patient with Schizophrenia. I wish that all the psychiatric hospitals knew of your program and would have recommended you the first 2 times my daughter was hospitalized.",
    service: "Doro Compass",
    author: "Member"
  }
];

const approaches = [
  {
    number: 1,
    title: "Recovery oriented",
    description: "Your diagnosis doesn't define you. Meaningful recovery means getting back to the things that are important to you. Let us be your partners in pursuing your goals.",
    image: "/images/approach-1.png"
  },
  {
    number: 2,
    title: "Supportive of individuals and families",
    description: "We partner with families from day one because decades of research show that family support is critical to recovery.",
    image: "/images/approach-2.png"
  },
  {
    number: 3,
    title: "Cross-disciplinary team based",
    description: "Recovery is a team sport. From expert clozapine management to peer coaching; our team is built to flexibly and conveniently meet your changing needs.",
    image: "/images/approach-3.png"
  }
];

const faqs = [
  {
    question: "I don't see the Practice tab, how do I get to it?",
    answer: "The Practice tab becomes available after you complete your initial onboarding and have been matched with a care team. If you've completed onboarding and still don't see it, please contact our support team."
  },
  {
    question: "How do I get started with Doro Mind?",
    answer: "Getting started is easy! Download our mobile app or take our online quiz to help us understand your situation. From there, our team will guide you through the next steps."
  },
  {
    question: "What conditions does Doro Mind treat?",
    answer: "We specialize in treating schizophrenia, bipolar disorder, and related brain disorders. Our team has extensive experience in helping individuals and families navigate these complex conditions."
  },
  {
    question: "Is Doro Mind covered by insurance?",
    answer: "Coverage varies by plan and location. We recommend contacting our team directly to discuss your specific insurance situation and available options."
  }
];

export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-primary text-primary-foreground border-b border-primary/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            <a href="/" className="flex-shrink-0" data-testid="link-home">
              <img 
                src="/images/doro-logo-small.png" 
                alt="Doro Mind" 
                className="h-8 w-auto"
                data-testid="img-logo"
              />
            </a>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6" data-testid="nav-desktop">
              <a href="#approach" className="text-sm font-medium text-primary-foreground/80 hover:text-primary-foreground transition-colors" data-testid="link-approach">
                Our Approach
              </a>
              <a href="#services" className="text-sm font-medium text-primary-foreground/80 hover:text-primary-foreground transition-colors" data-testid="link-services">
                Services
              </a>
              <a href="#testimonials" className="text-sm font-medium text-primary-foreground/80 hover:text-primary-foreground transition-colors" data-testid="link-testimonials">
                Testimonials
              </a>
              <a href="#faq" className="text-sm font-medium text-primary-foreground/80 hover:text-primary-foreground transition-colors" data-testid="link-faq">
                FAQ
              </a>
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <Button variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/10" asChild data-testid="button-login">
                <a href="https://app.doromind.com">Login</a>
              </Button>
              <Button variant="secondary" asChild data-testid="button-get-started">
                <a href="https://app.doromind.com/quiz">Get Started</a>
              </Button>
            </div>

            {/* Mobile menu button */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden text-primary-foreground hover:bg-primary-foreground/10"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t bg-background"
              data-testid="nav-mobile"
            >
              <nav className="container mx-auto px-4 py-4 flex flex-col gap-3">
                <a href="#approach" className="text-sm font-medium py-2" onClick={() => setMobileMenuOpen(false)}>Our Approach</a>
                <a href="#services" className="text-sm font-medium py-2" onClick={() => setMobileMenuOpen(false)}>Services</a>
                <a href="#testimonials" className="text-sm font-medium py-2" onClick={() => setMobileMenuOpen(false)}>Testimonials</a>
                <a href="#faq" className="text-sm font-medium py-2" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
                <div className="flex flex-col gap-2 pt-2 border-t">
                  <Button variant="outline" asChild className="w-full">
                    <a href="https://app.doromind.com">Login</a>
                  </Button>
                  <Button asChild className="w-full">
                    <a href="https://app.doromind.com/quiz">Get Started</a>
                  </Button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50 to-background dark:from-emerald-950/20 dark:to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center lg:text-left"
            >
              <p className="text-sm font-medium text-primary mb-4" data-testid="text-hero-tagline">
                We partner with families to treat
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6" data-testid="text-hero-title">
                schiz­o­phre­nia, bipolar, and related brain disorders.
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
                We provide comprehensive mental health support for individuals and their families, guiding you every step of the way toward meaningful recovery.
              </p>
              <Button size="lg" asChild className="gap-2" data-testid="button-hero-cta">
                <a href="https://app.doromind.com/quiz">
                  Start My Personal Recovery Report
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative"
            >
              <img
                src="/images/hero.png"
                alt="Family support illustration"
                className="w-full h-auto max-w-lg mx-auto"
                data-testid="img-hero"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 lg:py-24 bg-primary dark:bg-primary/90">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary-foreground text-center mb-4" data-testid="text-testimonials-title">
            What our members say
          </h2>
          <p className="text-primary-foreground/80 text-center mb-12 max-w-2xl mx-auto">
            Real stories from families who have found hope and support through Doro Mind.
          </p>

          <div className="relative max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="bg-white/10 backdrop-blur border-white/20 p-8 lg:p-12">
                  <div className="flex flex-col items-center text-center">
                    <img 
                      src="/images/doro-logo-small.png" 
                      alt="Doro Mind" 
                      className="w-12 h-12 mb-6 rounded-full"
                      data-testid="img-testimonial-logo"
                    />
                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <blockquote className="text-lg lg:text-xl text-primary-foreground mb-6 leading-relaxed" data-testid="text-testimonial-quote">
                      "{testimonials[currentTestimonial].quote}"
                    </blockquote>
                    <div className="mt-4">
                      <p className="font-semibold text-primary-foreground" data-testid="text-testimonial-service">
                        {testimonials[currentTestimonial].service}
                      </p>
                      <p className="text-primary-foreground/70" data-testid="text-testimonial-author">
                        {testimonials[currentTestimonial].author}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <Button
                variant="outline"
                size="icon"
                onClick={prevTestimonial}
                className="bg-white/10 border-white/20 text-primary-foreground"
                data-testid="button-testimonial-prev"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentTestimonial 
                        ? "bg-white w-6" 
                        : "bg-white/40 hover:bg-white/60"
                    }`}
                    data-testid={`button-testimonial-dot-${index}`}
                  />
                ))}
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={nextTestimonial}
                className="bg-white/10 border-white/20 text-primary-foreground"
                data-testid="button-testimonial-next"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="services" className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card className="p-8 h-full border-2 hover:border-primary/20 transition-colors">
                <img src="/images/feature-1.svg" alt="" className="w-16 h-16 mb-6" />
                <h3 className="text-xl font-bold mb-4" data-testid="text-feature-1-title">
                  Built by people with lived experience
                </h3>
                <p className="text-muted-foreground" data-testid="text-feature-1-description">
                  At Doro Mind, we're here to help you navigate mental health journeys, whether you need direct support, experts you can talk with when you need to or an extra boost to your existing care team. We are ready.
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="p-8 h-full border-2 hover:border-primary/20 transition-colors">
                <img src="/images/feature-2.svg" alt="" className="w-16 h-16 mb-6" />
                <h3 className="text-xl font-bold mb-4" data-testid="text-feature-2-title">
                  We are here for you
                </h3>
                <p className="text-muted-foreground" data-testid="text-feature-2-description">
                  We understand that life doesn't happen only when it's convenient. Doro Mind is with you in these unexpected moments so that you can take the next step confidently. We are here.
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="p-8 h-full border-2 hover:border-primary/20 transition-colors">
                <img src="/images/feature-3.svg" alt="" className="w-16 h-16 mb-6" />
                <h3 className="text-xl font-bold mb-4" data-testid="text-feature-3-title">
                  Made for your needs, today.
                </h3>
                <p className="text-muted-foreground" data-testid="text-feature-3-description">
                  With our two products, Doro Care and Doro Compass, we tailor our approach to fit your unique path, empowering you and your family every step of the way. Let's make wellness achievable together.
                </p>
              </Card>
            </motion.div>
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg" asChild className="gap-2" data-testid="button-discover-situation">
              <a href="https://app.doromind.com/quiz">
                Discover how Doro Mind may fit your situation
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Healing Section */}
      <section className="py-16 lg:py-24 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <img
                src="/images/healing-image.png"
                alt="Team support illustration"
                className="w-full h-auto max-w-md mx-auto rounded-2xl shadow-xl"
                data-testid="img-healing"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold mb-6" data-testid="text-healing-title">
                Healing is a team sport.
              </h2>
              <p className="text-muted-foreground mb-6 text-lg">
                Leaving the hospital with a paper prescription note and a pat on the back isn't gonna cut it. Who's going to help you when the medication isn't right? Who's there for you when you're getting back to school and back to life? You deserve more.
              </p>
              <p className="text-muted-foreground mb-8">
                Doro Mind has a range of memberships for you, including Doro Care and Doro Compass. Doro Consult always has your back with advice from our experts. We're also looking out for Mom and Dad or whoever you need most in your corner. Doro Care is the full team that is always working toward recovery. We believe you and we believe in you.
              </p>
              <Button asChild className="gap-2" data-testid="button-learn-support">
                <a href="https://www.doromind.com/approach">
                  Learn more about how we support families
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section id="approach" className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-approach-title">
              Learn about the Doro Mind approach
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              We believe that everyone impacted by psychosis–including family caregivers–deserves world class care that supports meaningful recovery.
            </p>
          </div>

          <div className="space-y-8">
            {approaches.map((approach, index) => (
              <motion.div
                key={approach.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-6 lg:p-8">
                  <div className="grid md:grid-cols-[auto_1fr_auto] gap-6 items-center">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold text-xl">
                      {approach.number}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2" data-testid={`text-approach-${approach.number}-title`}>
                        {approach.title}
                      </h3>
                      <p className="text-muted-foreground" data-testid={`text-approach-${approach.number}-description`}>
                        {approach.description}
                      </p>
                    </div>
                    <img
                      src={approach.image}
                      alt=""
                      className="w-24 h-24 object-contain hidden md:block"
                    />
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg" asChild className="gap-2" data-testid="button-learn-approach">
              <a href="https://www.doromind.com/approach">
                Learn more about our approach
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* App Download Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/5 via-emerald-100/50 to-primary/10 dark:from-primary/10 dark:via-emerald-900/20 dark:to-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold mb-6" data-testid="text-app-title">
                Discover which service is right for you and your family
              </h2>
              <p className="text-muted-foreground mb-8 text-lg">
                Download our mobile app and start the conversation.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button size="lg" asChild className="gap-2" data-testid="button-download-ios">
                  <a href="https://apps.apple.com/us/app/doro-mind/id6670178468" target="_blank" rel="noopener noreferrer">
                    <SiApple className="h-5 w-5" />
                    Download for iOS
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild className="gap-2" data-testid="button-download-android">
                  <a href="https://play.google.com/store/apps/details?id=com.doromind.app" target="_blank" rel="noopener noreferrer">
                    <SiGoogleplay className="h-5 w-5" />
                    Download for Android
                  </a>
                </Button>
              </div>

              <div className="flex items-center gap-4">
                <img
                  src="/images/qr-code.png"
                  alt="QR Code to download app"
                  className="w-24 h-24 rounded-lg border bg-white p-2"
                  data-testid="img-qr-code"
                />
                <p className="text-sm text-muted-foreground">
                  Scan to download the app
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative flex justify-center"
            >
              <img
                src="/images/double-rise.svg"
                alt=""
                className="absolute inset-0 w-full h-full object-contain opacity-20"
              />
              <img
                src="/images/app-preview.png"
                alt="Doro Mind mobile app"
                className="relative z-10 w-64 h-auto rounded-3xl shadow-2xl"
                data-testid="img-app-preview"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-faq-title">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Find answers to common questions about Doro Mind and our services.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`faq-${index}`}
                  className="border rounded-lg px-6"
                >
                  <AccordionTrigger className="text-left font-medium py-4" data-testid={`button-faq-${index}`}>
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4" data-testid={`text-faq-answer-${index}`}>
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12 lg:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            <div>
              <img
                src="/images/logo.png"
                alt="Doro Mind"
                className="h-8 w-auto mb-4"
                data-testid="img-footer-logo"
              />
              <p className="text-sm text-background/70">
                Partnering with families to treat schizophrenia, bipolar, and related brain disorders.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-background/70">
                <li><a href="#" className="hover:text-background transition-colors">Doro Care</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Doro Compass</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Doro Consult</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-background/70">
                <li><a href="#approach" className="hover:text-background transition-colors">Our Approach</a></li>
                <li><a href="#" className="hover:text-background transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-background/70">
                <li><a href="#" className="hover:text-background transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-background transition-colors">HIPAA Notice</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-background/20 mt-12 pt-8">
            <p className="text-sm text-background/60 text-center" data-testid="text-copyright">
              &copy; {new Date().getFullYear()} Doro Mind. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
