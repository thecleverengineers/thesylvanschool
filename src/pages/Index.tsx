import { useState, useCallback, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FeatureCard } from "@/components/ui/feature-card";
import { useInView } from "@/hooks/useInView";
import { TreePine, BookOpen, Users, Sparkles, ChevronDown, Download, X, ChevronLeft, ChevronRight } from "lucide-react";

// ---- Asset Imports ----
import heroImage from "@/assets/hero-classroom.jpg";
import heroVid from "@/assets/video/hero.mp4";
import campus1 from "@/assets/img/classroom/classroom.jpg";
import campus2 from "@/assets/img/classroom/libary.jpg";
import campus3 from "@/assets/img/school-compound/playground.jpg";
import campus4 from "@/assets/img/classroom-facilities/lab.jpg";
import campus5 from "@/assets/img/classroom-facilities/transport.jpg";
import campus6 from "@/assets/img/classroom-facilities/tiffin.jpg";
import foundationalImage from "@/assets/img/classroom/foundational.jpg";
import primaryImage from "@/assets/img/classroom/primary.jpg";
import middleImage from "@/assets/img/classroom/middle.jpg";
import prospectus from "@/assets/doc/prospectus.pdf";

// =================================================================
// ImageModal Component (Lightbox with Swipe Support)
// =================================================================

const ImageModal = ({ images, selectedIndex, onClose, onPrev, onNext }) => {
    if (selectedIndex === null) return null;

    const currentImage = images[selectedIndex];
    const isFirst = selectedIndex === 0;
    const isLast = selectedIndex === images.length - 1;

    const touchStartRef = useRef(0);
    const MIN_SWIPE_DISTANCE = 50;

    const handleTouchStart = (e) => {
        touchStartRef.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e) => {
        const touchEnd = e.changedTouches[0].clientX;
        const distance = touchStartRef.current - touchEnd;
        
        if (Math.abs(distance) > MIN_SWIPE_DISTANCE) {
            if (distance > 0) {
                if (!isLast) onNext();
            } else {
                if (!isFirst) onPrev();
            }
        }
    };
    
    // Keyboard Navigation
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                onClose();
            } else if (event.key === "ArrowLeft") {
                if (!isFirst) onPrev();
            } else if (event.key === "ArrowRight") {
                if (!isLast) onNext();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [selectedIndex, isFirst, isLast, onPrev, onNext, onClose]);


    return (
        <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-0 md:p-4"
            onClick={onClose}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
        >
            <div
                className="relative w-full max-w-6xl h-full md:h-[90vh] md:max-h-full"
                onClick={(e) => e.stopPropagation()}
            >
                <Button
                    onClick={onClose}
                    variant="ghost"
                    size="icon"
                    className="absolute top-4 left-4 z-10 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 h-10 w-10 md:h-12 md:w-12"
                >
                    <X size={24} />
                </Button>

                <div className="relative flex items-center justify-center w-full h-full md:h-[90vh] bg-transparent">
                    <img
                        src={currentImage.src}
                        alt={currentImage.alt}
                        className="max-h-full max-w-full object-contain shadow-2xl rounded-none md:rounded-lg p-0 md:p-4"
                    />
                </div>

                <div className="absolute bottom-0 w-full bg-black/50 text-center py-2 text-white text-md font-medium md:relative md:mt-4 md:text-lg md:bg-transparent md:text-white">
                    {currentImage.alt}
                </div>

                <Button
                    onClick={onPrev}
                    disabled={isFirst}
                    variant="ghost"
                    size="icon"
                    className={`hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 h-12 w-12 ${isFirst ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    <ChevronLeft size={32} />
                </Button>

                <Button
                    onClick={onNext}
                    disabled={isLast}
                    variant="ghost"
                    size="icon"
                    className={`hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 h-12 w-12 ${isLast ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    <ChevronRight size={32} />
                </Button>
            </div>
        </div>
    );
};


// =================================================================
// TestimonialCarousel Component (Mobile-only logic)
// =================================================================

const TestimonialCarousel = ({ testimonials, inView }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const containerRef = useRef(null);
    const touchStartRef = useRef(0);
    const MIN_SWIPE_DISTANCE = 50;
    const AUTOPLAY_INTERVAL = 5000; // 5 seconds

    const nextSlide = useCallback(() => {
        setCurrentIndex(prevIndex => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1));
    }, [testimonials.length]);

    const prevSlide = useCallback(() => {
        setCurrentIndex(prevIndex => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1));
    }, [testimonials.length]);

    // Autoplay Effect
    useEffect(() => {
        if (!inView) return;

        const timer = setInterval(nextSlide, AUTOPLAY_INTERVAL);
        return () => clearInterval(timer);
    }, [inView, nextSlide]);

    // Touch/Swipe Handlers
    const handleTouchStart = (e) => {
        touchStartRef.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e) => {
        const touchEnd = e.changedTouches[0].clientX;
        const distance = touchStartRef.current - touchEnd;
        
        if (Math.abs(distance) > MIN_SWIPE_DISTANCE) {
            if (distance > 0) { // Swiped left (show next)
                nextSlide();
            } else { // Swiped right (show previous)
                prevSlide();
            }
        }
    };

    return (
        <div 
            ref={containerRef}
            className={`w-full overflow-hidden transition-all duration-600 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
        >
            <div
                className="flex transition-transform duration-500 ease-in-out items-stretch" // Added items-stretch for equal card heights
                style={{ 
                    transform: `translateX(-${currentIndex * 100}%)`, 
                    width: `${testimonials.length * 100}%` 
                }}
            >
                {testimonials.map((testimonial, index) => (
                    <div 
                        key={index} 
                        className="flex-shrink-0 w-full p-1" // Added p-1 for slight margin between cards on swipe transition
                    >
                        <Card className="p-4 h-full flex flex-col justify-between hover:shadow-lg transition-all duration-300"> {/* Added flex-col and justify-between */}
                            {/* 🌟 FIX: Reduced text size to text-sm for better mobile fit */}
                            <p className="text-sm italic mb-4 leading-relaxed text-muted-foreground">"{testimonial.quote}"</p>
                            <div className="border-t pt-4">
                                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                            </div>
                        </Card>
                    </div>
                ))}
            </div>
            
            {/* Indicator Dots */}
            <div className="flex justify-center mt-6">
                {testimonials.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-3 h-3 mx-1 rounded-full transition-colors duration-300 ${
                            index === currentIndex ? 'bg-primary' : 'bg-gray-300 hover:bg-gray-400'
                        }`}
                        aria-label={`Go to testimonial ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};


// =================================================================
// 🏠 Index Component
// =================================================================

export default function Index() {
    const [featuresRef, featuresInView] = useInView();
    const [programsRef, programsInView] = useInView();
    const [testimonialsRef, testimonialsInView] = useInView();
    
    const [selectedImageIndex, setSelectedImageIndex] = useState(null);

    // Data definitions
    const documents = [
        {
          category: "Documents and Information",
          files: [
            { name: "Copies of Society/Trust/Company registration/renewal certificate as applicable", size: "621 KB", file: prospectus },
          ],
        },
    ];
    const features = [
        { icon: <TreePine size={40} />, title: "Nature-Integrated Learning", description: "Our unique outdoor classrooms and nature-based curriculum foster environmental awareness and hands-on exploration." },
        { icon: <BookOpen size={40} />, title: "Holistic Development", description: "We nurture mind, body, and spirit through a balanced approach to academics, arts, sports, and character building." },
        { icon: <Users size={40} />, title: "Individual Attention", description: "Small class sizes ensure every child receives personalized support to reach their full potential." },
        { icon: <Sparkles size={40} />, title: "Experienced Educators", description: "Our passionate, qualified teachers are committed to progressive education and lifelong learning." },
    ];

    const programs = [
        { level: "Early Years", age: "Ages 3-6", description: "Play-based learning that builds foundational skills through exploration and discovery in a nurturing environment.", image: foundationalImage },
        { level: "Primary School", age: "Ages 6-11", description: "Hands-on experiences across all subjects that develop critical thinking, creativity, and a love for learning.", image: primaryImage },
        { level: "Middle School", age: "Ages 11-14", description: "Rigorous coursework with project-based learning, preparing students for future academic challenges and leadership.", image: middleImage },
    ];

    const testimonials = [
        { quote: "We’re so happy with our decision to enroll our child here. The teachers are very caring and the school truly focuses on every child’s growth.", role: "Parent of class 3 student" },
        { quote: "We’ve seen such a positive change in our daughter since she joined. She’s more confident and expressive. The teachers genuinely care about each child’s progress.", role: "Parent of Class 8 student" },
        { quote: "From academics to arts and sports. Everything is well balanced. The staff is approachable and supportive too.", role: "Parent of class 5 student" },
    ];

    const campusImages = [
        { src: campus1, alt: "Classrooms" },
        { src: campus2, alt: "Library" },
        { src: campus3, alt: "Playground" },
        { src: campus4, alt: "Science Lab" },
        { src: campus5, alt: "Transport" },
        { src: campus6, alt: "Tiffin" },
    ];
    
    // Handlers for Modal State and Navigation
    const openModal = useCallback((index) => {
        setSelectedImageIndex(index);
        document.body.style.overflow = 'hidden';
    }, []);

    const closeModal = useCallback(() => {
        setSelectedImageIndex(null);
        document.body.style.overflow = 'unset';
    }, []);

    const goToPrev = useCallback(() => {
        setSelectedImageIndex(prevIndex => (prevIndex > 0 ? prevIndex - 1 : prevIndex));
    }, []);

    const goToNext = useCallback(() => {
        setSelectedImageIndex(prevIndex => (prevIndex < campusImages.length - 1 ? prevIndex + 1 : prevIndex));
    }, [campusImages.length]);

    return (
        <div className="min-h-screen">
            
            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                {/* Video Background */}
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster={heroImage}
                    className="absolute inset-0 w-full h-full object-cover"
                >
                    <source src={heroVid} type="video/mp4" />
                </video>

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/20"></div>

                <div className="relative z-10 text-center text-white container-custom px-4">
                    <h1
                        className="text-3xl md:text-5xl lg:text-7xl font-serif font-bold mb-8 text-shadow animate-fade-in opacity-0 tracking-wide"
                        style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}
                    >
                        THE SYLVAN<br />SCHOOL
                    </h1>
                    <p
                        className="text-lg italic md:text-xl mb-12 text-shadow animate-fade-in opacity-0 font-light tracking-widest"
                        style={{ animationDelay: "1s", animationFillMode: "forwards" }}
                    >
                        EXPLORE | LEARN | ACHIEVE
                    </p>
                    <div
                        className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in opacity-0"
                        style={{ animationDelay: "1.5s", animationFillMode: "forwards" }}
                    >
                        <Button asChild size="lg" className="text-base">
                            <Link to="/admissions">Schedule a Visit</Link>
                        </Button>
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="text-base border-2 border-white hover:border-primary hover:bg-primary text-primary hover:text-white"
                        >
                            <Link to="/academics">Explore Programs</Link>
                        </Button>
                    </div>
                </div>

                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white">
                    <ChevronDown size={32} />
                </div>
            </section>

            {/* Welcome Section */}
            <section className="section-padding bg-background">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-6">
                                Welcome to The Sylvan School
                            </h2>
                            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                                The Sylvan School is a day boarding school located at Hollohon colony, run by the Bridge Life Society. It is a co-ed school that embraces diversity and welcomes students of all religions, castes, and ethnicities. Founded in the year 2019, the school believes in nurturing every child for comprehensive development and views excellence, versatility and leadership as its core values.
                            </p>
                            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                                Our school believes in the power of education to transform lives and open doors to endless possibilities. It is through the process of exploring learning that we can truly discover our passions, interests, and talents. By actively engaging with our studies, we can broaden our horizons and deepen our understanding of the world around us.
                            </p>
                            <Button asChild variant="default">
                                <Link to="/about">Learn More About Us</Link>
                            </Button>
                        </div>
                        <div className="bg-primary-lighter rounded-lg h-96 lg:h-full min-h-[400px] flex items-center justify-center">
                            <img src={heroImage} alt="Classroom" className="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="section-padding bg-secondary">
                <div className="container-custom">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-center">
                        Why Choose The Sylvan School?
                    </h2>
                    <p className="text-lg text-muted-foreground mb-12 text-center max-w-2xl mx-auto">
                        Discover what makes us a unique choice for your child's education
                    </p>
                    <div
                        ref={featuresRef}
                        className={`grid md:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-600 ${
                            featuresInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                        }`}
                    >
                        {features.map((feature, index) => (
                            <div key={index} style={{ animationDelay: `${index * 0.1}s` }}>
                                <FeatureCard {...feature} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Programs Section */}
            <section className="section-padding bg-background">
                <div className="container-custom">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-center">
                        Our Academic Programs
                    </h2>
                    <p className="text-lg text-muted-foreground mb-12 text-center max-w-2xl mx-auto">
                        Age-appropriate curricula designed to nurture growth at every stage
                    </p>
                    <div
                        ref={programsRef}
                        className={`grid md:grid-cols-3 gap-8 transition-all duration-600 ${
                            programsInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                        }`}
                    >
                        {programs.map((program, index) => (
                            <Card
                                key={index}
                                className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105"
                            >
                                <div className="bg-primary-lighter h-48 flex items-center justify-center text-7xl">
                                    <img src={program.image} alt={program.description} className="w-full h-full object-cover rounded-lg" />
                                </div>
                                <div className="p-6">
                                    <div className="inline-block bg-primary text-white px-3 py-1 rounded-full text-sm font-medium mb-3">
                                        {program.age}
                                    </div>
                                    <h3 className="text-2xl font-serif font-bold mb-3">{program.level}</h3>
                                    <p className="text-muted-foreground mb-4">{program.description}</p>
                                    <Button asChild variant="outline" className="w-full">
                                        <Link to="/academics">View Curriculum</Link>
                                    </Button>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section - CORRECTED RESPONSIVENESS */}
            <section className="section-padding bg-secondary">
                <div className="container-custom">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-12 text-center">
                        What Parents Say
                    </h2>
                    
                    <div ref={testimonialsRef}>
                        {/* RENDER CAROUSEL ONLY ON MOBILE (hidden md:block) */}
                        <div className="md:hidden">
                            <TestimonialCarousel 
                                testimonials={testimonials} 
                                inView={testimonialsInView} 
                            />
                        </div>

                        {/* RENDER GRID ONLY ON DESKTOP (hidden on mobile, md:grid) */}
                        <div 
                            className={`hidden md:grid md:grid-cols-3 gap-8 transition-all duration-600 ${
                                testimonialsInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                            }`}
                        >
                            {testimonials.map((testimonial, index) => (
                                <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300">
                                    <p className="text-md text-muted-foreground italic mb-4 leading-relaxed">"{testimonial.quote}"</p>
                                    <div className="border-t pt-4">
                                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Campus Gallery Section – WITH MODAL/SWIPE */}
            <section className="section-padding bg-background">
                <div className="container-custom">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-center">
                        Experience Our Campus
                    </h2>
                    <p className="text-lg text-muted-foreground mb-12 text-center max-w-2xl mx-auto">
                        Explore our vibrant learning spaces and facilities
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {campusImages.map((img, index) => (
                            <div
                                key={index}
                                onClick={() => openModal(index)}
                                className="relative overflow-hidden rounded-lg group cursor-pointer"
                            >
                                <img
                                    src={img.src}
                                    alt={img.alt}
                                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <span className="text-white text-lg font-medium">{img.alt}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-8">
                        <Button asChild size="lg">
                            <Link to="/admissions">Schedule a Campus Tour</Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding bg-primary text-white">
                <div className="container-custom text-center">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4">
                        Begin Your Child's Journey
                    </h2>
                    <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
                        Join Us – Admissions Open for the New Academic Session
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button asChild size="lg" variant="secondary" className="text-base">
                            <Link to="/admissions">Apply Now</Link>
                        </Button>
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="text-base border-2 border-white text-primary hover:bg-primary hover:text-white"
                        >
                            <a
                                href={prospectus}
                                download
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-2"
                                title="Download PDF"
                            >
                                <Download size={20} />
                                Download Prospectus
                            </a>
                        </Button>
                    </div>
                </div>
            </section>
            
            {/* RENDER THE IMAGE MODAL HERE */}
            <ImageModal
                images={campusImages}
                selectedIndex={selectedImageIndex}
                onClose={closeModal}
                onPrev={goToPrev}
                onNext={goToNext}
            />
        </div>
    );
}