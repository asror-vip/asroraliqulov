import { Github, Instagram, Mail, Globe, Send, Briefcase } from "lucide-react";
import GojoImg from '../imgs/gojo.png';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="logo-png">
            <img src={GojoImg} alt="Asror Aliqulov" width="60" />
          </div>
          <div className="footer-social">
            <a href="https://github.com/asror-vip" target="_blank" rel="noopener noreferrer">
              <Github size={20} />
              <span>GitHub</span>
            </a>
            <a href="https://t.me/asror_blogss" target="_blank" rel="noopener noreferrer">
              <Send size={20} />
              <span>Telegram</span>
            </a>
            <a href="https://www.instagram.com/asror_blogss/" target="_blank" rel="noopener noreferrer">
              <Instagram size={20} />
              <span>Instagram</span>
            </a>
            <a href="https://contra.com/asror_aliqulov" target="_blank" rel="noopener noreferrer">
              <Globe size={20} />
              <span>Contra</span>
            </a>
            <a href="https://www.upwork.com/freelancers/~01faa822d5d28b54ef" target="_blank" rel="noopener noreferrer">
              <Briefcase size={20} />
              <span>Upwork</span>
            </a>
            <a href="mailto:asroraliqulov08@gmail.com">
              <Mail size={20} />
              <span>Email</span>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Asror Aliqulov. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
