import PageHero from "@/components/layout/PageHero";
import { Card } from "@/components/ui/card";
import { Target, Eye, Heart, Sprout, CircleCheck, Star } from "lucide-react";
import heroImage from "@/assets/hero-classroom.jpg";

export default function About() {
  const values = [
    {
      icon: <Heart size={40} />,
      title: "Compassion",
      description: "We nurture empathy, kindness, and respect for all members of our community and the world.",
    },
    {
      icon: <Sprout size={40} />,
      title: "Growth Mindset",
      description: "We believe in continuous learning, embracing challenges, and celebrating effort as much as achievement.",
    },
    {
      icon: <Star size={40} />,
      title: "Excellence",
      description: "We strive for the highest standards in teaching, learning, and all aspects of school life.",
    },
    {
      icon: <CircleCheck size={40} />,
      title: "Integrity",
      description: "We foster honesty, responsibility, and ethical behavior in everything we do.",
    },
  ];

  return (
    <div className="min-h-screen">
      <PageHero
        title="Our Story"
        subtitle="Where nature, learning, and community come together"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
        ]}
      />

      {/* Overview Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Welcome to The Sylvan School</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                The Sylvan School is a day boarding school located at Hollohon colony, run by the Bridge Life Society. It is a co-ed school that embraces diversity and welcomes students of all religions, castes, and ethnicities. Founded in the year 2019, the school believes in nurturing every child for comprehensive development and views excellence, versatility and leadership as its core values.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our school believes in the power of education to transform lives and open doors to endless possibilities. Through hands-on experiences, outdoor exploration, and individualized attention, we foster a genuine love for learning that extends far beyond the classroom walls.
              </p>
            </div>
            <div className="bg-primary-lighter rounded-lg h-96 lg:h-full min-h-[400px] flex items-center justify-center">
              <img src={heroImage} alt="Classroom" className="w-full h-full object-cover rounded-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="p-8">
              <div className="text-primary mb-4 text-5xl"><Target size={40} /></div>
              <h3 className="text-2xl font-serif font-bold mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To provide a joyful, stimulating, and nurturing environment where children develop a lifelong love for learning, respect for diversity, and the courage to pursue their dreams.
              </p>
            </Card>
            <Card className="p-8">
              <div className="text-primary mb-4 text-5xl"><Eye size={40} /></div>
              <h3 className="text-2xl font-serif font-bold mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be a leading progressive school that empowers children to become compassionate, creative, and critical thinkers who contribute positively to society and the environment.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-12 text-center">Our Core Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
                <div className="text-primary mb-4 flex justify-center">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-center">{value.title}</h3>
                <p className="text-sm text-muted-foreground text-center">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section-padding bg-secondary">
        <div className="container-custom max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-center">Our Educational Philosophy</h2>
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              <strong className="text-foreground">Child-Centered Learning:</strong> We believe each child is a capable learner with unique interests and needs. Our curriculum adapts to the child, not the other way around.
            </p>
            <p>
              <strong className="text-foreground">Progressive Education:</strong> We embrace progressive educational principles—hands-on learning, critical thinking, collaboration, and real-world connections.
            </p>
            <p>
              <strong className="text-foreground">Nature-Based Pedagogy:</strong> The natural world is our extended classroom. We integrate outdoor experiences, environmental education, and nature exploration into daily learning.
            </p>
            <p>
              <strong className="text-foreground">Holistic Development:</strong> Education encompasses intellectual, physical, emotional, social, and creative growth. We nurture the whole child.
            </p>
          </div>
        </div>
      </section>

      {/* Visit Our Campus - WITH CORRECT GOOGLE MAP */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Visit Our Campus</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Nestled in a serene, green neighborhood, our campus provides the perfect environment for learning and growth. We welcome families to visit and experience our warm, vibrant community firsthand.
              </p>
              <address className="not-italic space-y-2 text-muted-foreground mb-6">
                <p><strong className="text-foreground">Address:</strong> Hollohon Colony, P.O Eralibil, Dimapur, Nagaland 797112</p>
                <p><strong className="text-foreground">Phone:</strong> +91 8787413250</p>
                <p><strong className="text-foreground">Email:</strong> thesylvanprep@gmail.com</p>
              </address>
              <a
                href="https://www.google.com/maps/place/The+Sylvan+School/@25.8846228,93.7780902,17z/data=!3m1!4b1!4m6!3m5!1s0x374609cdf17c40f5:0x6deb83b92a905300!8m2!3d25.8846228!4d93.7780902!16s%2Fg%2F11rvbpqdxm"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
              >
                Get Directions
              </a>
            </div>

            {/* Embedded Google Map - CORRECT LOCATION */}
            <div className="relative w-full h-80 lg:h-full min-h-[320px] rounded-lg overflow-hidden shadow-lg">
              <iframe
                title="The Sylvan School - Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3575.8!2d93.7755153!3d25.8846228!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x374609cdf17c40f5%3A0x6deb83b92a905300!2sThe%20Sylvan%20School!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}