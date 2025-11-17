import PageHero from "@/components/layout/PageHero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2 } from "lucide-react";
import { useState, useCallback } from "react"; // Added useCallback import
import { toast } from "sonner";

export default function Admissions() {
    // Target WhatsApp Number (e.g., +91 8787413250)
    const WHATSAPP_NUMBER = "7005361185";

    const [formData, setFormData] = useState({
        parentName: "",
        email: "",
        phone: "",
        studentName: "",
        grade: "",
        message: "",
    });

    const handleChange = useCallback((e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value,
        }));
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const { parentName, email, phone, studentName, grade, message } = formData;

        // 1. Construct the formatted message for WhatsApp
        const formattedMessage = `
*Admissions Inquiry - The Sylvan School*

Hello, I would like to schedule a campus visit. Here are my details:

*Parent/Guardian Name:* ${parentName}
*Email:* ${email}
*Phone:* ${phone}
*Child's Name:* ${studentName}
*Grade Interested In:* ${grade}

*Message:*
${message || "No additional message."}

Thank you.
        `.trim(); // Use trim() to clean up leading/trailing white space

        // 2. Encode the message for the URL
        const encodedMessage = encodeURIComponent(formattedMessage);

        // 3. Construct the WhatsApp API URL
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

        // 4. Open the WhatsApp URL in a new window/tab
        window.open(whatsappUrl, "_blank");

        // 5. Show success toast (sonner)
        toast.success("Thank you! Opening WhatsApp to send your inquiry. Please press send.");

        // 6. Clear the form
        setFormData({ parentName: "", email: "", phone: "", studentName: "", grade: "", message: "" });
    };

    const steps = [
        {
            number: "1",
            title: "Inquiry & Campus Tour",
            description: "Contact us to schedule a visit and experience our campus firsthand.",
        },
        {
            number: "2",
            title: "Application Submission",
            description: "Complete and submit the application form with required documents.",
        },
        {
            number: "3",
            title: "Interaction/Interview",
            description: "Meet with our admissions team for a friendly interaction.",
        },
        {
            number: "4",
            title: "Admission Confirmation",
            description: "Receive admission decision and confirm enrollment.",
        },
    ];

    const faqItems = [
        {
            question: "What is the student-teacher ratio?",
            answer: "We maintain a ratio of 1:16 to ensure individual attention for every child.",
        },
        {
            question: "What are school timings?",
            answer: "School hours are 8:00 AM to 2:30 PM for primary and 8:00 AM to 3:00 PM for middle school.",
        },
        {
            question: "When is the lunch break?",
            answer: "Lunch break is from 12:30 PM to 1:00 PM for primary and 11:00 AM to 11:30 AM for pre-primary.",
        },
        {
            question: "Do you offer transportation?",
            answer: "Yes, we provide safe school bus service covering major areas in the city.",
        },
        {
            question: "What books does the school use for its academic curriculum?",
            answer: `Playschool to Class 5: Madhubun series
Classes 6 to 8: Combination of Madhubun and NCERT (CBSE) books
Class 9 and above: NCERT (CBSE) books`,
        }


    ];

    return (
        <div className="min-h-screen">
            <PageHero
                title="Join The Sylvan Family"
                subtitle="Admissions for Academic Year 2025-26 Now Open"
                breadcrumb={[
                    { label: "Home", href: "/" },
                    { label: "Admissions", href: "/admissions" },
                ]}
            />

            {/* Welcome Message */}
            <section className="section-padding bg-background">
                <div className="container-custom max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Begin Your Child's Journey</h2>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                        We're thrilled that you're considering The Sylvan School for your child's educational journey. We understand that choosing the right school is one of the most important decisions you'll make as a parent. Our admissions process is designed to be transparent, welcoming, and family-friendly. We look forward to welcoming you to The Sylvan family.
                    </p>
                </div>
            </section>

            {/* Admissions Process */}
            <section className="section-padding bg-secondary">
                <div className="container-custom">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-12 text-center">Admissions Process</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {steps.map((step, index) => (
                            <Card key={index} className="p-6 relative hover:shadow-lg transition-all duration-300">
                                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold mb-4 mx-auto">
                                    {step.number}
                                </div>
                                <h3 className="text-lg font-semibold mb-2 text-center">{step.title}</h3>
                                <p className="text-sm text-muted-foreground text-center">{step.description}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Campus Tour Booking - FUNCTIONALIZED FOR WHATSAPP */}
            <section className="section-padding bg-background">
                <div className="container-custom max-w-3xl mx-auto">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Schedule a Campus Visit</h2>
                        <p className="text-lg text-muted-foreground">
                            Experience our campus, meet our educators, and see our learning spaces in action.
                        </p>
                    </div>

                    <Card className="p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="parentName" className="block text-sm font-medium mb-2">Parent/Guardian Name *</label>
                                    <Input
                                        type="text"
                                        id="parentName"
                                        name="parentName"
                                        required
                                        value={formData.parentName}
                                        onChange={handleChange}
                                        placeholder="Your name"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium mb-2">Email *</label>
                                    <Input
                                        type="email"
                                        id="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="your@email.com"
                                    />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium mb-2">Phone Number *</label>
                                    <Input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="(555) 123-4567"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="studentName" className="block text-sm font-medium mb-2">Child's Name *</label>
                                    <Input
                                        type="text"
                                        id="studentName"
                                        name="studentName"
                                        required
                                        value={formData.studentName}
                                        onChange={handleChange}
                                        placeholder="Child's name"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="grade" className="block text-sm font-medium mb-2">Grade/Level Interested In *</label>
                                <Input
                                    type="text"
                                    id="grade"
                                    name="grade"
                                    required
                                    value={formData.grade}
                                    onChange={handleChange}
                                    placeholder="e.g., Nursery, Grade 1, Grade 5"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium mb-2">Message (Optional)</label>
                                <Textarea
                                    rows={4}
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Any questions or specific requirements..."
                                />
                            </div>

                            <Button type="submit" size="lg" className="w-full">
                                Submit Inquiry
                            </Button>
                        </form>
                    </Card>
                </div>
            </section>

            {/* Eligibility & Documents */}
            <section className="section-padding bg-secondary">
                <div className="container-custom">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-12 text-center">Eligibility & Requirements</h2>
                    <div className="grid gap-8 max-w-xl mx-auto">
                        <Card className="p-6">
                            <h3 className="text-xl font-semibold mb-4">Required Documents</h3>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-2">
                                    <CheckCircle2 className="text-primary mt-1 flex-shrink-0" size={18} />
                                    <span>Birth certificate</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle2 className="text-primary mt-1 flex-shrink-0" size={18} />
                                    <span>Previous school records</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle2 className="text-primary mt-1 flex-shrink-0" size={18} />
                                    <span>Transfer certificate (original)</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle2 className="text-primary mt-1 flex-shrink-0" size={18} />
                                    <span>Passport-size photographs (child & parents)</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle2 className="text-primary mt-1 flex-shrink-0" size={18} />
                                    <span>Adhar Card</span>
                                </li>
                            </ul>
                        </Card>
                    </div>
                </div>
            </section>


            {/* FAQ Section */}
            <section className="section-padding bg-background">
                <div className="container-custom max-w-4xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-12 text-center">Frequently Asked Questions</h2>
                    <div className="space-y-4">
                        {faqItems.map((item, index) => (
                            <Card key={index} className="p-6">
                                <h3 className="font-semibold mb-2">{item.question}</h3>
                                <p className="text-muted-foreground whitespace-pre-line">{item.answer}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Info */}
            <section className="section-padding bg-primary text-white">
                <div className="container-custom text-center">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Have Questions?</h2>
                    <p className="text-lg mb-6 max-w-2xl mx-auto">
                        Our admissions team is here to help. Contact us for any queries about the admissions process.
                    </p>
                    <div className="space-y-2">
                        <p className="text-lg">
                            <strong>Admissions Office:</strong> +91 8787413250
                        </p>
                        <p className="text-lg">
                            <strong>Email:</strong> thesylvanprep@gmail.com
                        </p>
                        <p>Office Hours: Monday - Friday, 9:30 AM - 2:30 PM,<br /> Saturday: 9:30 AM - 12:00 PM</p>
                    </div>
                </div>
            </section>
        </div>
    );
}