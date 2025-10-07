import { NewsletterSubscription } from "./NewsletterSubscription";
import { Mail, MessageSquare, Github, Twitter, Linkedin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t border-border mt-20 bg-gradient-to-r from-background to-muted/20">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand Section */}
        <div className="lg:col-span-1">
          <h3 className="text-xl font-bold mb-4 text-primary">Tutorial Assistance</h3>
          <p className="text-muted-foreground mb-4">
            Your one-stop destination for developer resources, tutorials, and AI-powered assistance.
          </p>
          <div className="flex gap-3">
            <a 
              href="https://github.com" 
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a 
              href="https://twitter.com" 
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a 
              href="https://linkedin.com" 
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-primary">Quick Links</h3>
          <div className="space-y-2 text-muted-foreground">
            <p><a href="/" className="hover:text-primary transition-colors">Home</a></p>
            <p><a href="/faq" className="hover:text-primary transition-colors">FAQ</a></p>
            <p><a href="/contact" className="hover:text-primary transition-colors">Contact</a></p>
            <p><a href="/resources" className="hover:text-primary transition-colors">All Resources</a></p>
          </div>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-primary">Contact</h3>
          <div className="space-y-3 text-muted-foreground">
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 mt-0.5" />
              <div>
                <p className="font-medium">Email</p>
                <p>support@tutorialassistance.com</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MessageSquare className="w-5 h-5 mt-0.5" />
              <div>
                <p className="font-medium">Response Time</p>
                <p>Usually within 24 hours</p>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-primary">Stay Updated</h3>
          <NewsletterSubscription compact={true} showTitle={false} />
        </div>
      </div>
      
      <div className="mt-8 pt-8 border-t border-border text-center text-muted-foreground">
        <p>© 2025 Tutorial Assistance. Built by Rida with ❤️</p>
      </div>
    </div>
  </footer>
  );
};
