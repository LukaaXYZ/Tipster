import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  
  return (
    <footer className="border-t bg-card mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">Tipster</h3>
            <p className="text-sm text-muted-foreground">
              {t("footer.tagline")}
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">{t("footer.product")}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/explore" data-testid="link-footer-explore"><span className="hover:text-foreground">{t("header.explore")}</span></Link></li>
              <li><Link href="/create" data-testid="link-footer-create"><span className="hover:text-foreground">{t("header.createSlip")}</span></Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">{t("footer.support")}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground" data-testid="link-footer-faq">{t("footer.faq")}</a></li>
              <li><a href="#" className="hover:text-foreground" data-testid="link-footer-contact">{t("footer.contact")}</a></li>
              <li><a href="#" className="hover:text-foreground" data-testid="link-footer-terms">{t("footer.terms")}</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">{t("footer.company")}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground" data-testid="link-footer-about">{t("footer.about")}</a></li>
              <li><a href="#" className="hover:text-foreground" data-testid="link-footer-blog">{t("footer.blog")}</a></li>
              <li><a href="#" className="hover:text-foreground" data-testid="link-footer-careers">{t("footer.careers")}</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Tipster. {t("footer.rights")}</p>
        </div>
      </div>
    </footer>
  );
}
