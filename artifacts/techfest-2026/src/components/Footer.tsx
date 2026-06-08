import { FaTwitter, FaLinkedin, FaInstagram, FaYoutube } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="bg-background border-t border-glow-cyan py-12 border-cyan-500/40 relative z-20">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h2 className="font-display text-2xl text-cyan-500 text-glow-cyan mb-2" data-testid="footer-logo">TECHFEST 2026</h2>
          <p className="font-sans text-muted-foreground text-sm uppercase tracking-wider">IIT Bombay</p>
        </div>
        
        <div className="flex space-x-6">
          <a href="#" className="text-muted-foreground hover:text-cyan-400 transition-colors" data-testid="footer-social-twitter"><FaTwitter size={24} /></a>
          <a href="#" className="text-muted-foreground hover:text-cyan-400 transition-colors" data-testid="footer-social-linkedin"><FaLinkedin size={24} /></a>
          <a href="#" className="text-muted-foreground hover:text-cyan-400 transition-colors" data-testid="footer-social-instagram"><FaInstagram size={24} /></a>
          <a href="#" className="text-muted-foreground hover:text-cyan-400 transition-colors" data-testid="footer-social-youtube"><FaYoutube size={24} /></a>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-8 text-center border-t border-cyan-900/30 pt-8">
        <p className="font-sans text-muted-foreground/60 text-sm tracking-widest">© 2026 Techfest, IIT Bombay. All rights reserved.</p>
      </div>
    </footer>
  );
}
