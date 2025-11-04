import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { TrendingUp, Languages } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Header() {
  const [location] = useLocation();
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { path: "/explore", label: t("header.explore"), mobileLabel: t("header.explore"), isSpecial: false },
    { path: "/create", label: t("header.createSlip"), mobileLabel: t("header.createShort"), isSpecial: false },
    { path: "/wallet", label: t("header.wallet"), mobileLabel: t("header.wallet"), isSpecial: false },
    { path: "/profile", label: t("header.profile"), mobileLabel: t("header.profileShort"), isSpecial: true },
  ];

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ka" : "en");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="container mx-auto px-2 md:px-4">
        <div className="flex h-14 md:h-16 items-center justify-between gap-2">
          {/* Logo */}
          <Link href="/" data-testid="link-home">
            <div className="flex items-center gap-1.5 md:gap-2 hover-elevate rounded-md px-1.5 md:px-2 py-1">
              <TrendingUp className="h-5 w-5 md:h-6 md:w-6 text-primary" />
              <span className="text-base md:text-xl font-bold">Tipster</span>
            </div>
          </Link>

          {/* Navigation - Always visible */}
          <nav className="flex items-center gap-1 md:gap-1 flex-1 justify-end">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path} data-testid={`link-nav-${item.label.toLowerCase().replace(" ", "-")}`}>
                <Button
                  variant={
                    item.isSpecial 
                      ? (location === item.path ? "default" : "outline")
                      : (location === item.path ? "secondary" : "ghost")
                  }
                  size="sm"
                  className="text-xs md:text-sm px-2.5 md:px-3 min-h-9"
                >
                  <span className="hidden sm:inline">{item.label}</span>
                  <span className="sm:hidden">{item.mobileLabel}</span>
                </Button>
              </Link>
            ))}
            
            {/* Language Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="text-xs md:text-sm px-2 md:px-2.5 min-h-9 gap-1"
              data-testid="button-language-toggle"
              title={language === "en" ? t("header.language.ka") : t("header.language.en")}
            >
              <Languages className="h-3.5 w-3.5 md:h-4 md:w-4" />
              <span className="font-semibold hidden sm:inline">{language === "en" ? t("header.language.ka") : t("header.language.en")}</span>
              <span className="font-semibold sm:hidden">{language === "en" ? t("header.language.ka.short") : t("header.language.en.short")}</span>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
