import PageHero from "@/components/layout/PageHero";
import { Card } from "@/components/ui/card";
import { BookOpen, Users, Lightbulb, Target } from "lucide-react";
import { useInView } from "@/hooks/useInView";

import foundationalImage from "@/assets/img/classroom/foundational.jpg";
import primaryImage from "@/assets/img/classroom/primary.jpg";
import middleImage from "@/assets/img/classroom/middle.jpg";
import principal from "@/assets/img/principal.png";

export default function Academics() {
  const [ref1, isInView1] = useInView();
  const [ref2, isInView2] = useInView();
  const [ref3, isInView3] = useInView();

  const programs = [
    {
      name: "Foundational Stage",
      class: "Playschool - class 2",
      description: "Our foundational stage program provides a nurturing, play-based learning environment where young children develop foundational skills through exploration and discovery.",
      subjects: ["Language Development", "Numeracy", "Creative Arts", "Motor Skills", "Social-Emotional Learning"],
      image: foundationalImage,
    },
    {
      name: "Primary School",
      class: "Class 3-5",
      description: "The Primary program builds on curiosity and wonder, offering hands-on learning experiences across all subject areas while developing critical thinking and creativity.",
      subjects: ["Language Arts", "Mathematics", "Science", "Social Studies", "Arts & Music", "Physical Education"],
      image: primaryImage,
    },
    {
      name: "Middle School",
      class: "Class 6-8",
      description: "Our Middle School prepares students for future academic challenges with rigorous coursework, project-based learning, and opportunities for leadership and independence.",
      subjects: ["Advanced Math", "Sciences", "Humanities", "Technology", "Foreign Language", "Electives"],
      image: middleImage,
    },
  ];

  const principles = [
    {
      icon: <BookOpen size={40} />,
      title: "Student-Centered Learning",
      description: "We recognize each child's unique learning style and pace, adapting our approach to meet individual needs.",
    },
    {
      icon: <Users size={40} />,
      title: "Collaborative Environment",
      description: "Students learn through cooperation, developing essential social skills and teamwork abilities.",
    },
    {
      icon: <Lightbulb size={40} />,
      title: "Critical Thinking",
      description: "We encourage questioning, problem-solving, and creative thinking in all learning activities.",
    },
    {
      icon: <Target size={40} />,
      title: "Holistic Development",
      description: "Education extends beyond academics to include physical, emotional, and social growth.",
    },
  ];

  return (
    <div className="min-h-screen">
      <PageHero
        title="Academic Excellence"
        subtitle="Nurturing minds through progressive, child-centered education"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Academics", href: "/academics" },
        ]}
      />

      {/* Curriculum Section */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-center">The Sylvan School Curriculum</h2>
            <Card className="p-8 md:p-12 mb-8">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                The Sylvan School, Dimapur, is a CBSE-affiliated institution providing quality education beginning from the early years. Our curriculum is designed to provide quality education in a nurturing environment that encourages curiosity, discipline, and creativity. With small class sizes, we ensure personal attention to every learner, focusing on building a strong academic foundation along with moral and social growth.
              </p>
              <h3 className="text-2xl font-serif font-bold mb-4">Curriculum Framework</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our curriculum follows the CBSE guidelines, balancing academic learning with co-scholastic development. It aims to develop essential life skills, critical thinking, and creativity while promoting emotional and social well-being.
              </p>
            </Card>  
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Our Academics</h2>
            <h3 className="text-xl font-semibold mb-4">Embracing Challenge</h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The academic program at The Sylvan School places an emphasis on every aspect of student growth and development, while meeting state requirements. Suitable class sizes and exceptional, qualified teachers allow us to offer a comfortable and inclusive educational environment, while ensuring each student receives the individualized attention and support they need.
            </p>
          </div>

          <div
            ref={ref1}
            className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-600 ${
              isInView1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            {principles.map((principle, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300 hover:scale-105">
                <div className="text-primary mb-4 flex justify-center">{principle.icon}</div>
                <h3 className="text-lg font-semibold mb-2 text-center">{principle.title}</h3>
                <p className="text-sm text-muted-foreground text-center">{principle.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Our Programs</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Age-appropriate curricula designed to foster growth at every stage
            </p>
          </div>

          <div
            ref={ref2}
            className={`space-y-12 transition-all duration-600 ${
              isInView2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            {programs.map((program, index) => (
              <div
                key={index}
                className={`flex flex-col ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                } gap-8 items-center`}
              >
                <div className="flex-1 bg-white rounded-lg shadow-md p-8">
                  <div className="inline-block bg-primary-lighter text-primary px-4 py-1 rounded-full text-sm font-medium mb-4">
                    {program.class}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-serif font-bold mb-4">{program.name}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{program.description}</p>
                  <div className="space-y-2">
                    <h4 className="font-semibold mb-3">Core Areas:</h4>
                    <div className="flex flex-wrap gap-2">
                      {program.subjects.map((subject, idx) => (
                        <span
                          key={idx}
                          className="bg-primary-lighter text-primary px-3 py-1 rounded-full text-sm"
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex-1 bg-primary-lighter rounded-lg h-64 flex items-center justify-center">
                  {/* <span className="text-primary text-6xl">📚</span> */}
                  <img src={program.image} alt={program.name} className="w-full h-full object-cover rounded-lg" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Assessment Section */}
      <section className="section-padding bg-secondary">
        <div
          ref={ref3}
          className={`container-custom transition-all duration-600 ${
            isInView3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-center">Assessment & Progress</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-4">Continuous Assessment</h3>
                <p className="text-muted-foreground mb-4">
                  We use a variety of assessment methods including observations, portfolios, projects, and standardized tests to track student progress holistically.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span>Regular formative assessments</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span>Detailed progress reports</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span>Student portfolios</span>
                  </li>
                </ul>
              </Card>
              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-4">Parent Communication</h3>
                <p className="text-muted-foreground mb-4">
                  We believe in strong parent-teacher partnerships. Regular communication ensures families are informed and involved in their child's education.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span>Quarterly parent-teacher conferences</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span>Open-door communication policy</span>
                  </li>
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </section>
            
      {/* Principal's Message */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-center">
              Message from Principal
            </h2>
            <Card className="p-8 md:p-12">
              <img
                src={principal}
                alt="Principal Suzzanne"
                className="w-[300px] h-auto rounded-sm float-left mr-6 mb-4 md:mb-2 md:mr-8"
              />
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Welcome to our school website. We are delighted to have you here. This
                platform will serve as a valuable resource for all the latest news,
                updates, and important information about our school.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Our school believes in the power of education to transform lives and
                open doors to endless possibilities. It is through the process of
                exploring learning that we can truly discover our passions,
                interests, and talents. By actively engaging with our studies, we can
                broaden our horizons and deepen our understanding of the world around
                us. As a school, we are committed to providing you with the necessary
                resources and support to facilitate your exploration and achievement.
                Our dedicated teachers, well-equipped classrooms, and
                state-of-the-art facilities are all designed to create an environment
                conducive to learning and personal growth. Additionally, we offer a
                wide range of extracurricular activities, clubs, and organizations
                that cater to diverse interests and talents.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Remember that each day presents a new opportunity to learn, grow, and
                make a positive impact on the world around you. Embark on this
                exciting adventure and make the most of your time here at our school.
              </p>
              <div className="border-t pt-4 clear-both">
                <p className="font-semibold">Regards,</p>
                <p className="font-semibold">Suzzanne Ayemi</p>
                <p className="text-sm text-muted-foreground">
                  Principal, The Sylvan School
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

    </div>
  );
}
