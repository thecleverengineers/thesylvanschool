import PageHero from "@/components/layout/PageHero";
import { Card } from "@/components/ui/card";
import { FileText, Download } from "lucide-react";

// Document imports
import society from "@/assets/doc/Copies of Society Trust Company registration renewal certificate as applicable.pdf";
import noc from "@/assets/doc/Copy of No Objection Certificate(NOC) issued, if applicable by the State UT.pdf";
import recognition from "@/assets/doc/Copies of recognition certificate under RTE Act 2009, and its renewal if applicable.pdf";
import safety from "@/assets/doc/Copy of valid building safety certificate as per the National Building Code.pdf";
import fireSafety from "@/assets/doc/Copy of valid fire safety certificate issue by the competent authority.pdf";
import selfCertification from "@/assets/doc/Copy of The Self Certification Submitted by the School For Affiliation Upgradation Extension of Affiliation.pdf";
import sanitation from "@/assets/doc/Copies of valid water, health and sanitation certificate.pdf";
import affidavit from "@/assets/doc/Self Affidavit of School.pdf";

import feeStructure from "@/assets/doc/Fee Structure of the School.pdf";
import academicCalendar from "@/assets/doc/Annual Academic Calendar.pdf";
import smc from "@/assets/doc/List of School Management Committee(SMC).pdf";
import pta from "@/assets/doc/List of Parent Teacher Association(PTA) members.pdf";

export default function PublicDisclosure() {
  const documents = [
    {
      category: "Documents and Information",
      files: [
        { name: "Copies of Society/Trust/Company registration/renewal certificate as applicable", size: "621 KB", file: society },
        { name: "Copy of No Objection Certificate(NOC) issued, if applicable by the State/UT", size: "268 KB", file: noc },
        { name: "Copies of recognition certificate under RTE Act 2009, and its renewal if applicable", size: "306 KB", file: recognition },
        { name: "Copy of valid building safety certificate as per the National Building Code", size: "526 KB", file: safety },
        { name: "Copy of valid fire safety certificate issue by the competent authority", size: "203 KB", file: fireSafety },
        { name: "Copy of The Self Certification Submitted by the School For Affiliation/Upgradation/Extension of Affiliation", size: "203 KB", file: selfCertification },
        { name: "Copies of valid water, health and sanitation certificate", size: "203 KB", file: sanitation },
        { name: "Self Affidavit of School", size: "203 KB", file: affidavit },
      ],
    },
    {
      category: "Result and Academics",
      files: [
        { name: "Fee Structure of the School", size: "156 KB", file: feeStructure },
        { name: "Annual Academic Calendar", size: "89 KB", file: academicCalendar },
        { name: "List of School Management Committee(SMC)", size: "124 KB", file: smc },
        { name: "List of Parent Teacher Association(PTA) members", size: "298 KB", file: pta },
      ],
    },
  ];

  // const managementCommittee = [
  //   { name: "Dr. Rajesh Verma", role: "Chairperson" },
  //   { name: "Ms. Anjali Desai", role: "Member - Parent Representative" },
  //   { name: "Mr. Suresh Nair", role: "Member - Local Authority" },
  //   { name: "Dr. Priya Menon", role: "Member - Principal" },
  //   { name: "Ms. Kavita Sharma", role: "Member - Teacher Representative" },
  // ];

  const mandatoryInfo = [
    { label: "School Name", value: "The Sylvan School" },
    { label: "Principal", value: "Suzzanne Ayemi" },
    { label: "Affiliation Number", value: "1430076" },
    { label: "School Code", value: "35638" },
    { label: "Year of Establishment", value: "2019" },
    { label: "Email", value: "thesylvanprep@gmail.com" },
    { label: "Website", value: "www.thesylvanschool.com" },
    { label: "Total Campus Area", value: "10702 Sq.Mtrs" },
  ];

  const StaffInfo = [
    { label: "Principal", value: "Suzzanne Ayemi (MA B.Ed in English)" },
    { label: "Total NO. of Teachers", value: "15" },
    { label: "PGTs", value: "" },
    { label: "TGTs", value: "7" },
    { label: "PRTs", value: "5" },
    { label: "NTTs", value: "2" },
    { label: "PETs/PTI", value: "1" },
    // { label: "Teacher Section Ratio", value: "1:6" },
    { label: "Details of Special Eductor", value: "Lashili ( Diploma in Special Education)" },
    { label: "Details of Counsellor and Wellness Teacher", value: "Linokali Aye (MA Counselling) " },
    { label: "Total Campus Area of the school (in square meters)", value: "10702 Sq.Mtrs" },
    { label: "No. and size of the classroom (in sq. ft.)", value: "11 classroom, 500 Sq.mtr" },
    { label: "No. and size of the laboratories including computer labs (in sq. mtr)", value: "2 lab, 600 sq.mtr" },
    { label: "Internet Facility", value: "Yes" },
    { label: "No. of Boys Toilets", value: "5" },
    { label: "No. of Girls Toilets", value: "6" },
  ];

  return (
    <div className="min-h-screen">
      <PageHero
        title="Public Disclosure"
        subtitle="Transparency and compliance in accordance with educational regulations"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Public Disclosure", href: "/public-disclosure" },
        ]}
      />

      {/* Introduction */}
      <section className="section-padding bg-background">
        <div className="container-custom max-w-4xl mx-auto text-center">
          <p className="text-lg text-muted-foreground leading-relaxed">
            In accordance with regulatory requirements, The Sylvan School provides the following mandatory information and documents for public access. We are committed to transparency and compliance with all educational standards and regulations.
          </p>
        </div>
      </section>

      {/* Mandatory Information */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-12 text-center">School Information</h2>
          <Card className="p-8 max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-4">
              {mandatoryInfo.map((item, index) => (
                <div key={index} className="flex justify-between border-b border-border pb-2">
                  <span className="font-medium">{item.label}:</span>
                  <span className="text-muted-foreground">{item.value}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* Document Repository - FIXED DOWNLOADS */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-12 text-center">Document Repository</h2>
          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {documents.map((category, catIndex) => (
              <Card key={catIndex} className="p-6">
                <h3 className="text-xl font-semibold mb-4 text-primary">{category.category}</h3>
                <div className="space-y-3">
                  {category.files.map((file, fileIndex) => (
                    <div
                      key={fileIndex}
                      className="flex items-center justify-between p-3 bg-secondary rounded-lg hover:bg-primary/5 transition-colors cursor-pointer group"
                      onClick={() => window.open(file.file, "_blank")}
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="text-primary" size={20} />
                        <div>
                          <p className="font-medium text-sm">{file.name}</p>
                          <p className="text-xs text-muted-foreground">PDF • {file.size}</p>
                        </div>
                      </div>

                      {/* DOWNLOAD BUTTON - NOW WORKS! */}
                      <a
                        href={file.file}
                        download
                        onClick={(e) => e.stopPropagation()}
                        className="inline-block p-2 rounded-full hover:bg-primary/10 transition-colors"
                        title="Download PDF"
                      >
                        <Download
                          className="text-muted-foreground group-hover:text-primary transition-colors"
                          size={20}
                        />
                      </a>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Staff Information */}
      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-12 text-center">Staff Information</h2>
          <Card className="p-8 max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-4">
              {StaffInfo.map((item, index) => (
                <div key={index} className="flex justify-between border-b border-border pb-2">
                  <span className="font-medium">{item.label}:</span>
                  <span className="text-muted-foreground">{item.value}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* School Management Committee */}
      {/* <section className="section-padding bg-secondary">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-12 text-center">
            School Management Committee
          </h2>
          <Card className="p-8 max-w-4xl mx-auto">
            <div className="space-y-4">
              {managementCommittee.map((member, index) => (
                <div key={index} className="flex justify-between items-center border-b border-border pb-3">
                  <span className="font-medium">{member.name}</span>
                  <span className="text-muted-foreground text-sm">{member.role}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-sm text-muted-foreground">
                <strong>Contact:</strong> For queries or complaints, contact the committee at{" "}
                <a href="mailto:smc@sylvanschool.edu" className="text-primary hover:underline">
                  smc@sylvanschool.edu
                </a>
              </p>
            </div>
          </Card>
        </div>
      </section> */}

      {/* Grievance Redressal */}
      {/* <section className="section-padding bg-background">
        <div className="container-custom max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8 text-center">Grievance Redressal</h2>
          <Card className="p-8">
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">Filing a Complaint:</h3>
                <p className="text-muted-foreground">
                  Parents or guardians may submit grievances in writing to the school office or via email to{" "}
                  <a href="mailto:grievance@sylvanschool.edu" className="text-primary hover:underline">
                    grievance@sylvanschool.edu
                  </a>
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Contact Person:</h3>
                <p className="text-muted-foreground">
                  Ms. Anita Sharma, Academic Coordinator
                  <br />
                  Phone: (555) 123-4567 Ext. 102
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Response Timeline:</h3>
                <p className="text-muted-foreground">
                  All grievances will be acknowledged within 3 working days and resolved within 15 working days.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Escalation:</h3>
                <p className="text-muted-foreground">
                  If not resolved satisfactorily, concerns may be escalated to the School Management Committee.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section> */}
    </div>
  );
}