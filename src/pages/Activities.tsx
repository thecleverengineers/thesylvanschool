import PageHero from "@/components/layout/PageHero";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, CookingPot, Book, Leaf, Globe, Heart } from "lucide-react";

// Fitness images
import imgSports from "@/assets/img/activities/sports.jpg";
import imgTeam from "@/assets/img/activities/team-building.jpg";
import imgHealthy from "@/assets/img/activities/track.jpg";
import imgGoals from "@/assets/img/activities/goals.jpg";

// Culinary images
import imgCooking from "@/assets/img/activities/culinary1.jpg";
import imgCreative from "@/assets/img/activities/culinary2.jpg";
import imgLeadership from "@/assets/img/activities/culinary3.jpg";
import imgCooperation from "@/assets/img/activities/culinary4.jpg";

// Book images
import imgReading from "@/assets/img/classroom-facilities/book-club.jpg";
import imgDiscussion from "@/assets/img/classroom-facilities/book1.jpg";
import imgCulture from "@/assets/img/classroom-facilities/library.jpg";
import imgExplore from "@/assets/img/classroom-facilities/book2.jpg";

// Nature images
import imgFarm from "@/assets/img/activities/nature (3).jpg";
import imgGardening from "@/assets/img/activities/nature (5).jpg";
import imgNature from "@/assets/img/activities/nature (6).jpg";
import imgOutdoor from "@/assets/img/activities/nature (2).jpg";

// Game images
import imgChess from "@/assets/img/classroom-facilities/chess.jpg";
import imgAbacus from "@/assets/img/classroom-facilities/abacus.jpg";
import imgCube from "@/assets/img/classroom-facilities/cube.jpg";

// Club images
import activitiesFitness from "@/assets/img/classroom-facilities/tableTennis.jpg";
import activitiesCulinary from "@/assets/img/classroom-facilities/culinary-club.jpg";
import activitiesBookclub from "@/assets/img/classroom-facilities/book-club.jpg";
import mathClub from "@/assets/img/classroom/maths.jpg";
import ecoClub from "@/assets/img/classroom-facilities/eco.jpg";
import performanceClub from "@/assets/img/classroom/performance.jpg";
import artsCraftsClub from "@/assets/img/classroom/arts-crafts.jpg";
import taekwondoClub from "@/assets/img/activities/taekwondo.jpg";
import musicClub from "@/assets/img/classroom/music.png";

// fall festival image
import fall1 from "@/assets/img/fall/fall-fest.jpg";
import fall2 from "@/assets/img/fall/fall-fest2.jpg";
import fall3 from "@/assets/img/fall/fall-fest3.jpg";
import fall4 from "@/assets/img/fall/fall-fest4.jpg";
import fall5 from "@/assets/img/fall/fall-fest5.jpg";

// prep-class images
import prepClass1 from "@/assets/img/prep-class/prep-class.jpg";
import prepClass2 from "@/assets/img/prep-class/prep-class2.jpg";
import prepClass3 from "@/assets/img/prep-class/prep-class3.jpg";
import prepClass4 from "@/assets/img/prep-class/prep-class4.jpg";
import prepClass5 from "@/assets/img/prep-class/prep-class5.jpg";
import prepClass6 from "@/assets/img/prep-class/prep-class6.jpg";

// environment-day images
import envDay1 from "@/assets/img/environment/environment-day.jpg";
import envDay2 from "@/assets/img/environment/environment-day2.jpg";
import envDay3 from "@/assets/img/environment/environment-day3.jpg";
import envDay4 from "@/assets/img/environment/environment-day4.jpg";
import envDay5 from "@/assets/img/environment/environment-day5.jpg";
import envDay6 from "@/assets/img/environment/environment-day6.jpg";

// yoga images
import yoga1 from "@/assets/img/yogo/yoga.jpg";
import yoga2 from "@/assets/img/yogo/yoga2.jpg";
import yoga3 from "@/assets/img/yogo/yoga3.jpg";
import yoga4 from "@/assets/img/yogo/yoga4.jpg";

// x-mas images
import xmas1 from "@/assets/img/x-mas/x-mas.jpg";
import xmas2 from "@/assets/img/x-mas/x-mas2.jpg";
import xmas3 from "@/assets/img/x-mas/x-mas3.jpg";
import xmas4 from "@/assets/img/x-mas/x-mas4.jpg";

// Cooking images
import cooking1 from "@/assets/img/cooking/cooking.jpg";
import cooking2 from "@/assets/img/cooking/cooking2.jpg";
import cooking3 from "@/assets/img/cooking/cooking3.jpg";
import cooking4 from "@/assets/img/cooking/cooking4.jpg";

export default function Activities() {
  const categories = [
    {
      id: "fitness",
      label: "Fitness Club",
      shortLabel: "Fitness",
      icon: <Trophy size={24} />,
      activities: [
        { name: "Sports & Recreation", description: "Broad variety of sports and recreational activities based on student interest.", image: imgSports },
        { name: "Team Building", description: "Activities designed to help students unite in diverse groups.", image: imgTeam },
        { name: "Healthy Lifestyles", description: "Programs encouraging physical fitness and well-being.", image: imgHealthy },
        { name: "Goal Achievement", description: "Working together to achieve common goals and objectives.", image: imgGoals },
      ],
    },
    {
      id: "culinary",
      label: "Culinary Club",
      shortLabel: "Culinary",
      icon: <CookingPot size={24} />,
      activities: [
        { name: "Cooking Techniques", description: "Learn different cooking methods and culinary skills.", image: imgCooking },
        { name: "Creative Outlet", description: "Fun and creative cooking projects for students.", image: imgCreative },
        { name: "Leadership Skills", description: "Develop leadership abilities through culinary activities.", image: imgLeadership },
        { name: "Cooperation", description: "Work together in teams to create delicious dishes.", image: imgCooperation },
      ],
    },
    {
      id: "books",
      label: "Book Club",
      shortLabel: "Books",
      icon: <Book size={24} />,
      activities: [
        { name: "Reading Sessions", description: "Meet once in two weeks to read and discuss books.", image: imgReading },
        { name: "Literary Discussions", description: "Engaging conversations about stories and characters.", image: imgDiscussion },
        { name: "Reading Culture", description: "Building a strong reading habit among students.", image: imgCulture },
        { name: "Book Exploration", description: "Discover different genres and authors together.", image: imgExplore },
      ],
    },
    {
      id: "nature",
      label: "Nature & Farm",
      shortLabel: "Nature",
      icon: <Leaf size={24} />,
      activities: [
        { name: "Farm to School", description: "Hands-on learning through sustainable agriculture.", image: imgFarm },
        { name: "Gardening", description: "Plant and care for vegetables and flowers.", image: imgGardening },
        { name: "Environmental Awareness", description: "Learn about nature and conservation.", image: imgNature },
        { name: "Outdoor Learning", description: "Educational activities in natural settings.", image: imgOutdoor },
      ],
    },
    {
      id: "games",
      label: "Educational Games",
      shortLabel: "Games",
      icon: <Globe size={24} />,
      activities: [
        { name: "Chess", description: "Strategic thinking and problem-solving through chess.", image: imgChess },
        { name: "Abacus", description: "Enhances mental agility, focus, and numerical proficiency through hands-on calculation techniques.", image: imgAbacus },
        { name: "Rubik's cube", description: "Builds patience, logical thinking, and creativity through fun, hands-on puzzle solving.", image: imgCube },
      ],
    },
    {
      id: "events",
      label: "Special Events",
      shortLabel: "Events",
      icon: <Heart size={24} />,
      activities: [
        { name: "Fall Festival", description: "Celebrating autumn with fun activities and community gathering.", image: fall1, gallery: [fall1, fall2, fall3, fall4, fall5] },
        { name: "Prep Class Activities", description: "Engaging activities designed for our youngest learners.", image: prepClass1, gallery: [prepClass1, prepClass2, prepClass3, prepClass4, prepClass5, prepClass6] },
        { name: "Environment Day", description: "Promoting environmental awareness and sustainability practices.", image: envDay1, gallery: [envDay1, envDay2, envDay3, envDay4, envDay5, envDay6] },
        { name: "Yoga Sessions", description: "Mindfulness and physical wellness through yoga practice.", image: yoga1, gallery: [yoga1, yoga2, yoga3, yoga4] },
        { name: "Christmas Celebration", description: "Festive celebrations bringing joy and community spirit.", image: xmas1, gallery: [xmas1, xmas2, xmas3, xmas4] },
        { name: "Cooking Activities", description: "Hands-on culinary experiences for young chefs.", image: cooking1, gallery: [cooking1, cooking2, cooking3, cooking4] },
      ],
    },
  ];

  const clubs = [
    {
      id: "english",
      title: "English Club",
      image: imgReading,
      description: "The English Club aims to enhance students' language skills through engaging activities such as debates, creative writing, and literature discussions.",
      days: "Every working saturday: 1, 3, 5th"
    },
    {
      id: "math",
      title: "Math Club",
      image: mathClub,
      description: "The Math Club provides a supportive environment for students to explore mathematical concepts, solve problems collaboratively, and participate in competitions.",
      days: "Every working saturday: 1, 3, 5th"
    },
    {
      id: "fitness",
      title: "Fitness Club",
      image: imgSports,
      description: "The Fitness Club promotes physical well-being through various activities such as yoga, aerobics, and team sports.",
      days: "Every working saturday: 1, 3, 5th"
    },
    {
      id: "culinary",
      title: "Culinary Club",
      image: activitiesCulinary,
      description: "The School Culinary Arts Club was created to stimulate, foster and promote students interest in the culinary arts. It desires to teach different cooking techniques and provides students a fun and creative outlet while developing leadership and cooperation skills.",
      days: "Every working saturday: 1, 3, 5th"
    },
    {
      id: "eco",
      title: "Eco Club",
      image: ecoClub,
      description: "The Eco Club is dedicated to promoting environmental awareness and sustainability. Members engage in activities such as tree planting, recycling drives, and nature conservation projects.",
      days: "Every working saturday: 1, 3, 5th"
    },
    {
      id: "performance",
      title: "Performance Club",
      image: performanceClub,
      description: "The Performance Club encourages students to express themselves through drama, music, and dance. It provides opportunities for performances and helps build confidence and teamwork skills.",
      days: "Every working saturday: 1, 3, 5th"
    },
    {
      id: "arts & crafts",
      title: "Arts & Crafts Club",
      image: artsCraftsClub,
      description: "The Arts & Crafts Club encourages creativity and self-expression through various artistic mediums. Members can explore painting, drawing, sculpture, and more.",
      days: "Every working saturday: 1, 3, 5th"
    },
    {
      id: "taekwondo",
      title: "Taekwondo class",
      image: taekwondoClub,
      description: "The Taekwondo Club promotes physical fitness, discipline, and self-defense skills through martial arts training.",
      days: "Once a week"
    },
    {
      id: "music",
      title: "Music Class",
      image: musicClub,
      description: "The Music Class provides a platform for students to explore their musical talents, collaborate with peers, and participate in performances.",
      days: "Once a week"
    },
  ];

  const events = [
    { name: "Annual Day", month: "December", description: "Celebration of student achievements with performances and exhibitions." },
    { name: "Sports Day", month: "February", description: "Athletic competitions and team sports for all grade levels." },
    { name: "Science Fair", month: "March", description: "Student research projects and scientific demonstrations." },
    { name: "Cultural Fest", month: "October", description: "Multicultural celebration with music, dance, and food." },
    { name: "Inter-school Competitions", month: "Year-round", description: "Academic, sports, and arts competitions with other schools." },
  ];

  return (
    <div className="min-h-screen">
      <PageHero
        title="Beyond the Classroom"
        subtitle="Discover a world of activities that inspire, challenge, and nurture every child's passions"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Activities", href: "/activities" },
        ]}
      />

      {/* Introduction */}
      <section className="section-padding bg-background">
        <div className="container-custom max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">The Sylvan School Clubs & Activities</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            The Sylvan School is proud to have a continuously growing selection of different activities that take place outside of the classroom. Our Saturday programme provides additional experience with various clubs designed to nurture creativity, teamwork, and lifelong learning.
          </p>
        </div>
      </section>

      {/* Clubs - Visual Grid Layout */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="grid gap-12 lg:gap-16">
            {clubs.map((club, index) => (
              <div 
                key={club.id} 
                className={`grid lg:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-dense' : ''
                }`}
              >
                <div className={`relative overflow-hidden rounded-2xl shadow-xl ${
                  index % 2 === 1 ? 'lg:col-start-2' : ''
                }`}>
                  <img 
                    src={club.image} 
                    alt={club.title}
                    className="w-full h-[400px] md:h-[500px] object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className={`${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                  <Card className="p-8 md:p-10 bg-card border-border shadow-lg">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-primary">
                      {club.title}
                    </h2>
                    <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                      {club.description}
                    </p>
                    <p className="text-primary text-sm md:text-lg text-muted-foreground leading-relaxed mt-4">
                      <strong>Days:</strong> {club.days}
                    </p>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>  

      {/* Activities by Category - WITH IMAGES */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-12 text-center">Explore Our Activities And Events</h2>
          
          <Tabs defaultValue="fitness" className="w-full">
            <TabsList className="grid w-full grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-2 h-auto p-2 mb-8">
              {categories.map((category) => (
                <TabsTrigger 
                  key={category.id} 
                  value={category.id} 
                  className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2 sm:py-2.5 px-2 text-xs sm:text-sm"
                >
                  <span className="shrink-0">{category.icon}</span>
                  <span className="text-[10px] sm:text-xs md:text-sm leading-tight text-center sm:text-left">
                    {category.shortLabel}
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>

            {categories.map((category) => (
              <TabsContent key={category.id} value={category.id}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {category.activities.map((activity, index) => (
                    <Card 
                      key={index} 
                      className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-[1.02] cursor-pointer group"
                    >
                      <div className="relative h-48 sm:h-52 overflow-hidden">
                        <img 
                          src={activity.image} 
                          alt={activity.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                      <div className="p-4 sm:p-5">
                        <h3 className="text-base sm:text-lg font-semibold mb-2 text-foreground">{activity.name}</h3>
                        <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2">{activity.description}</p>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Annual Events */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-12 text-center">Annual Events & Celebrations</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {events.map((event, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300">
                <div className="inline-block bg-primary text-white px-3 py-1 rounded-full text-sm font-medium mb-3">
                  {event.month}
                </div>
                <h3 className="text-xl font-serif font-semibold mb-2">{event.name}</h3>
                <p className="text-sm text-muted-foreground">{event.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Ready to Explore?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Visit our campus to see our activities in action and discover how we nurture every child's unique talents and interests.
          </p>
          <a
            href="/admissions"
            className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary-lighter hover:text-primary transition-all duration-300 hover:scale-105"
          >
            Schedule a Visit
          </a>
        </div>
      </section>
    </div>
  );
}