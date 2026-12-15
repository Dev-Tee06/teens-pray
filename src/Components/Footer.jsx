import { FaInstagram, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

const WHATSAPP_LINK = "https://chat.whatsapp.com/C5xbPYMDNbJ5IvP0zQgjOW";

export default function Footer() {
  return (
    <footer className="site-footer relative bg-gray-950 text-gray-300 pt-20 md:pt-24 pb-8 overflow-hidden mt-20">
      <div className="footer-ambient footer-ambient-one absolute top-0 left-1/4 w-[40rem] h-[20rem] bg-orange-600/10 rounded-full blur-[120px] -z-10 pointer-events-none translate-y-[-50%]" />
      <div className="footer-ambient footer-ambient-two absolute bottom-0 right-1/4 w-[30rem] h-[30rem] bg-red-800/10 rounded-full blur-[100px] -z-10 pointer-events-none translate-y-[50%]" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="footer-shell max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          className="footer-wordmark"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          aria-label="Teens Pray"
        >
          TEENS <span>PRAY</span>
        </motion.div>

        <div className="footer-info-grid grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="footer-about md:col-span-5">
            <p className="footer-kicker">A generation awakened</p>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-md font-medium">
              Teens-Pray is a faith-driven movement empowering teenagers to deepen their relationship with God and shine as lights in their generation.
            </p>
          </div>

          <div className="md:col-span-4 flex flex-col items-start space-y-5">
            <h3 className="footer-heading">Get in touch</h3>
            <div className="space-y-3 w-full flex flex-col items-start text-sm md:text-[15px] font-medium">
              <a href="mailto:teenspray01@gmail.com" className="footer-contact-link">
                <span className="footer-contact-icon"><FaEnvelope /></span>teenspray01@gmail.com
              </a>
              <a href="tel:09036857626" className="footer-contact-link">
                <span className="footer-contact-icon"><FaWhatsapp /></span>09036857626
              </a>
              <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="footer-contact-link">
                <span className="footer-contact-icon"><FaWhatsapp /></span>Join WhatsApp Group
              </a>
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col items-start space-y-5">
            <h3 className="footer-heading">Follow us</h3>
            <p className="text-gray-400 text-sm font-medium leading-relaxed">Stay connected with the movement.</p>
            <a
              href="https://www.instagram.com/teenspray01"
              target="_blank"
              rel="noreferrer"
              aria-label="Teens-Pray on Instagram"
              className="footer-social"
            >
              <FaInstagram />
            </a>
          </div>
        </div>

        <div className="footer-bottom mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-gray-500 text-sm font-medium">
          <p>© {new Date().getFullYear()} Teens-Pray. All rights reserved.</p>
          <p className="tracking-wide">Prayer <span>·</span> Purpose <span>·</span> Impact</p>
        </div>
      </div>
    </footer>
  );
}
