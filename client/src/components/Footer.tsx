import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="border-t bg-card mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">Tipster</h3>
            <p className="text-sm text-muted-foreground">
              The betting slip marketplace with auto-refund on losing tips.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/explore" data-testid="link-footer-explore">
                  <span className="hover:text-foreground" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                    Explore Slips
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/create" data-testid="link-footer-create">
                  <span className="hover:text-foreground" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                    Create Slip
                  </span>
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground" data-testid="link-footer-faq">FAQ</a></li>
              <li><a href="#" className="hover:text-foreground" data-testid="link-footer-contact">Contact</a></li>
              <li><a href="#" className="hover:text-foreground" data-testid="link-footer-terms">Terms</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/landing" data-testid="link-footer-about">
                  <span className="hover:text-foreground" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                    About
                  </span>
                </Link>
              </li>
              <li><a href="#" className="hover:text-foreground" data-testid="link-footer-blog">Blog</a></li>
              <li><a href="#" className="hover:text-foreground" data-testid="link-footer-careers">Careers</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Tipster. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
