import { motion } from "framer-motion";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, CreditCard } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";

export function Footer() {
  return (
    <footer className="bg-black text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-4 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div className="text-center md:text-left">
              <h3 className="text-2xl mb-2">Join Our Newsletter</h3>
              <p className="text-gray-400">
                Get exclusive deals, new arrivals, and style tips delivered to your inbox.
              </p>
            </div>
            <div className="flex gap-2 w-full md:w-auto md:min-w-[400px]">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-500 flex-1"
              />
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" variant="secondary" className="whitespace-nowrap">
                  Subscribe
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <h3 className="text-3xl mb-4">STORE</h3>
            <p className="text-gray-400 mb-6 max-w-sm">
              Your destination for premium fashion and accessories. We curate the finest selection of contemporary style for the modern individual.
            </p>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-gray-400">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span>123 Fashion Ave, New York, NY 10001</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>hello@store.com</span>
              </div>
            </div>

            <div className="flex gap-3">
              <motion.div whileHover={{ scale: 1.1, y: -5 }} whileTap={{ scale: 0.95 }}>
                <Button variant="outline" size="icon" className="border-white/20 text-white hover:bg-white hover:text-black transition-colors">
                  <Facebook className="w-5 h-5" />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1, y: -5 }} whileTap={{ scale: 0.95 }}>
                <Button variant="outline" size="icon" className="border-white/20 text-white hover:bg-white hover:text-black transition-colors">
                  <Instagram className="w-5 h-5" />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1, y: -5 }} whileTap={{ scale: 0.95 }}>
                <Button variant="outline" size="icon" className="border-white/20 text-white hover:bg-white hover:text-black transition-colors">
                  <Twitter className="w-5 h-5" />
                </Button>
              </motion.div>
            </div>
          </motion.div>

          {/* Shop Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="mb-6">Shop</h4>
            <ul className="space-y-3 text-gray-400">
              <motion.li whileHover={{ x: 5 }}><a href="#" className="hover:text-white transition-colors">New Arrivals</a></motion.li>
              <motion.li whileHover={{ x: 5 }}><a href="#" className="hover:text-white transition-colors">Best Sellers</a></motion.li>
              <motion.li whileHover={{ x: 5 }}><a href="#" className="hover:text-white transition-colors">Men's Collection</a></motion.li>
              <motion.li whileHover={{ x: 5 }}><a href="#" className="hover:text-white transition-colors">Women's Collection</a></motion.li>
              <motion.li whileHover={{ x: 5 }}><a href="#" className="hover:text-white transition-colors">Accessories</a></motion.li>
              <motion.li whileHover={{ x: 5 }}><a href="#" className="hover:text-white transition-colors">Sale</a></motion.li>
            </ul>
          </motion.div>

          {/* Customer Service */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="mb-6">Customer Service</h4>
            <ul className="space-y-3 text-gray-400">
              <motion.li whileHover={{ x: 5 }}><a href="#" className="hover:text-white transition-colors">Contact Us</a></motion.li>
              <motion.li whileHover={{ x: 5 }}><a href="#" className="hover:text-white transition-colors">Track Order</a></motion.li>
              <motion.li whileHover={{ x: 5 }}><a href="#" className="hover:text-white transition-colors">Shipping Info</a></motion.li>
              <motion.li whileHover={{ x: 5 }}><a href="#" className="hover:text-white transition-colors">Returns & Exchanges</a></motion.li>
              <motion.li whileHover={{ x: 5 }}><a href="#" className="hover:text-white transition-colors">Size Guide</a></motion.li>
              <motion.li whileHover={{ x: 5 }}><a href="#" className="hover:text-white transition-colors">FAQs</a></motion.li>
            </ul>
          </motion.div>

          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="mb-6">Company</h4>
            <ul className="space-y-3 text-gray-400">
              <motion.li whileHover={{ x: 5 }}><a href="#" className="hover:text-white transition-colors">About Us</a></motion.li>
              <motion.li whileHover={{ x: 5 }}><a href="#" className="hover:text-white transition-colors">Careers</a></motion.li>
              <motion.li whileHover={{ x: 5 }}><a href="#" className="hover:text-white transition-colors">Store Locations</a></motion.li>
              <motion.li whileHover={{ x: 5 }}><a href="#" className="hover:text-white transition-colors">Our Blog</a></motion.li>
              <motion.li whileHover={{ x: 5 }}><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></motion.li>
              <motion.li whileHover={{ x: 5 }}><a href="#" className="hover:text-white transition-colors">Terms of Service</a></motion.li>
            </ul>
          </motion.div>
        </div>

        <Separator className="bg-white/10 mb-8" />

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <p className="text-gray-400 text-center md:text-left">
            © 2025 STORE. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <p className="text-gray-400 text-sm">We Accept</p>
            <div className="flex items-center gap-4">
              <motion.div whileHover={{ y: -5 }} className="bg-white rounded px-3 py-2 flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-black" />
              </motion.div>
              <motion.div whileHover={{ y: -5 }} className="bg-white rounded px-3 py-2 flex items-center justify-center">
                <span className="text-black">VISA</span>
              </motion.div>
              <motion.div whileHover={{ y: -5 }} className="bg-white rounded px-3 py-2 flex items-center justify-center">
                <span className="text-black">MC</span>
              </motion.div>
              <motion.div whileHover={{ y: -5 }} className="bg-white rounded px-3 py-2 flex items-center justify-center">
                <span className="text-black">AMEX</span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}