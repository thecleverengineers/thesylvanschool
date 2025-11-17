import { Link } from "react-router-dom";
// import { Facebook, Instagram, Twitter, Youtube, Mail } from "lucide-react";
import { Instagram, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import sylvanLogoWhite from "@/assets/logo/Without BG2.png";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-custom py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* School Info */}
          <div>
            <div className="text-xl font-serif font-bold text-white mb-4">
              <img
                src={sylvanLogoWhite}
                alt="The Sylvan School"
                className="h-16 sm:h-[100px] w-auto transition-transform group-hover:scale-105"
              />
            </div>
            <p className="text-sm mb-4">
              Where Learning Grows Naturally
            </p>
            <address className="not-italic text-sm space-y-2">
              <h4 className="text-white text-sm font-semibold mb-2">Address</h4>
              <p>Hollohon Colony, Eralibil,</p>
              <p>Nagaland 797115, India</p>
              <p>Email: info@sylvanschool.edu</p>
            </address>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/admissions" className="hover:text-white transition-colors">
                  Admissions
                </Link>
              </li>
              <li>
                <Link to="/public-disclosure" className="hover:text-white transition-colors">
                  Public Disclosure
                </Link>
              </li>
            </ul>
          </div>

          {/* Academics */}
          <div>
            <h3 className="text-white font-semibold mb-4">Academics</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/academics" className="hover:text-white transition-colors">
                  Early Years Program
                </Link>
              </li>
              <li>
                <Link to="/academics" className="hover:text-white transition-colors">
                  Primary School
                </Link>
              </li>
              <li>
                <Link to="/academics" className="hover:text-white transition-colors">
                  Middle School
                </Link>
              </li>
              <li>
                <Link to="/academics" className="hover:text-white transition-colors">
                  Curriculum Overview
                </Link>
              </li>
              <li>
                <Link to="/activities" className="hover:text-white transition-colors">
                  Activities & Sports
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-white font-semibold mb-4">Connect With Us</h3>
            <div className="flex gap-4 mb-6">
              {/* <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-primary flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a> */}
              <a
                href="https://www.instagram.com/thesylvanschool/?hl=en"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-primary flex items-center justify-center transition-colors"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={20} />
              </a>
              {/* <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-primary flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-primary flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={20} />
              </a> */}
            </div>
            <h4 className="text-white text-sm font-semibold mb-2">Call Us</h4>
            <div className="flex gap-2">
              <p>Phone: +91 8787413250</p>
              {/* <Input
                type="email"
                placeholder="Your email"
                className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
              />
              <Button size="icon" variant="default">
                <Mail size={18} />
              </Button> */}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>&copy; {new Date().getFullYear()} The Sylvan School. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
