import PageHero from "@/components/layout/PageHero";
import { Card } from "@/components/ui/card";
import { Mail, Award } from "lucide-react";
import  viliya from "@/assets/img/staff/viliya sumi.png";
import  bicky from "@/assets/img/staff/bicky das.png";
import  holika from "@/assets/img/staff/holika chopy.png";
import  renpeni from "@/assets/img/staff/renpeni kikon.png";
import  inakali from "@/assets/img/staff/inakali shohe.png";
import  depeu from "@/assets/img/staff/depeu kenye.png";
import  priscilla from "@/assets/img/staff/Priscilla L Yimchunger.jpg";
import  shelly from "@/assets/img/staff/Shelly H Chophy.jpg";
import  likivi from "@/assets/img/staff/N Likivi Awomi.jpg";
import  inakali2 from "@/assets/img/staff/Inakali Shohe.jpg";
import  chuchuru from "@/assets/img/staff/Chuchuru Apfiitir.jpg";
import  neipotsole from "@/assets/img/staff/Neipotsole2.jpg";

// import { profile } from "console";

export default function Staff() {
  const staffMembers = [
    {
      profile: viliya,
      name: "Viliya Sumi",
      role: "Trained Graduate Teacher (TGT)" 
    },
    { 
      profile: bicky,
      name: "Bicky Das",
      role: "Trained Graduate Teacher (TGT)" 
    },
    { 
      profile: holika,
      name: "Holika Chopy",
      role: "Primary Teacher (PRT)" 
    },
    { 
      profile: renpeni,
      name: "Renpeni Kikon",
      role: "Primary Teacher (PRT)" 
    },
    {
      profile: inakali, 
      name: "H Inakali Shohe",
      role: "Trained Graduate Teacher (TGT)" 
    },
    { 
      profile: depeu,
      name: "Depeu Kenye",
      role: "Nursery Teacher (NTT)" 
    },
    { 
      profile: neipotsole,
      name: "Neipotsole",
      role: "Trained Graduate Teacher (TGT)" 
    },
    { 
      profile: shelly,
      name: "Shelly H Chophy",
      role: "Primary Teacher (PRT)" 
    },
    { 
      profile: chuchuru,
      name: "Chuchuru Apfiitir",
      role: "Nursery Teacher (NTT)" 
    },
    { 
      profile: inakali2,
      name: "V Inakali Shohe",
      role: "Primary Teacher (PRT)"        
    },
    { 
      profile: likivi,
      name: "N Likivi Awomi",
      role: "Trained Graduate Teacher (TGT)" 
    },
    { 
      profile: priscilla,
      name: "Priscilla L Yimchunger",
      role: "Nursery Teacher (NTT)" 
    },
  ];


  return (
    <div className="min-h-screen">
      <PageHero
        title="Meet Our Staff"
        subtitle="Passionate educators dedicated to your child's growth"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Staff", href: "/staff" },
        ]}
      />

      {/* Staff Grid */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {staffMembers.map((staff, index) => (
              <Card key={index} className="px-2 py-4 h-auto sm:h-[360px] hover:shadow-lg transition-all duration-300 hover:scale-105">
                <div className="flex flex-col items-center text-center">
                  <div className="w-auto sm:w-[280px] h-auto sm:h-[250px] rounded-md flex items-center justify-center mb-4">
                    {/* <span className="text-primary text-4xl">👤</span> */}
                    <img className="w-full h-full rounded-md" src={staff.profile} alt={staff.name} />
                  </div>
                  <h3 className="font-semibold text-lg">{staff.name}</h3>
                  <p className="text-gray-600 text-sm">{staff.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
