import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "en" | "ka";

interface Translations {
  [key: string]: {
    en: string;
    ka: string;
  };
}

const translations: Translations = {
  // Header
  "header.explore": { en: "Explore", ka: "აღმოაჩინე" },
  "header.createSlip": { en: "Create Slip", ka: "შექმენი სლიპი" },
  "header.createShort": { en: "Create", ka: "შექმნა" },
  "header.wallet": { en: "Wallet", ka: "საფულე" },
  "header.profile": { en: "Profile", ka: "პროფილი" },
  "header.profileShort": { en: "Me", ka: "მე" },
  "header.language.en": { en: "English", ka: "English" },
  "header.language.ka": { en: "ქართული", ka: "ქართული" },
  
  // Landing Page
  "landing.hero.title": { en: "Bet Smart, Win Big with Tipster", ka: "ფსონი ჭკვიანურად, მოიგე დიდი თიფსთერით" },
  "landing.hero.subtitle": { en: "Join the revolution in betting tips marketplace. Buy winning predictions, sell your expertise, and earn with our risk-free guarantee.", ka: "შემოგვიერთდი ფსონების საბაზრო რევოლუციაში. იყიდე გამარჯვებული პროგნოზები, გაყიდე შენი ექსპერტიზა და გამოიმუშავე ჩვენი რისკ-ფრი გარანტიით." },
  "landing.hero.getStarted": { en: "Get Started", ka: "დაიწყე" },
  "landing.hero.browseTips": { en: "Browse Tips", ka: "დაათვალიერე ტიპები" },
  
  "landing.features.title": { en: "Why Choose Tipster?", ka: "რატომ აირჩიო Tipster?" },
  "landing.features.riskFree.title": { en: "Risk-Free Guarantee", ka: "რისკ-ფრი გარანტია" },
  "landing.features.riskFree.desc": { en: "Only pay for winning tips. Automatic refund if predictions don't win.", ka: "გადაიხადე მხოლოდ გამარჯვებული ტიპებისთვის. ავტომატური დაბრუნება თუ პროგნოზები არ მოიგო." },
  "landing.features.expertTipsters.title": { en: "Expert Tipsters", ka: "ექსპერტი ტიპსტერები" },
  "landing.features.expertTipsters.desc": { en: "Access verified predictions from top-performing betting experts.", ka: "მიიღე დამოწმებული პროგნოზები საუკეთესო ფსონების ექსპერტებისგან." },
  "landing.features.easyEarnings.title": { en: "Easy Earnings", ka: "მარტივი შემოსავალი" },
  "landing.features.easyEarnings.desc": { en: "Share your betting expertise and earn ₾10 per successful tip.", ka: "გაუზიარე შენი ფსონების ექსპერტიზა და გამოიმუშავე ₾10 თითო წარმატებული ტიპისთვის." },
  "landing.features.instantPayouts.title": { en: "Instant Payouts", ka: "მყისიერი გადახდები" },
  "landing.features.instantPayouts.desc": { en: "Get paid immediately when your tips win. No waiting periods.", ka: "მიიღე გადახდა მყისიერად როდესაც შენი ტიპები მოიგებს. დაცდის გარეშე." },
  
  "landing.howItWorks.title": { en: "How It Works", ka: "როგორ მუშაობს" },
  "landing.howItWorks.buyers": { en: "For Buyers", ka: "მყიდველებისთვის" },
  "landing.howItWorks.sellers": { en: "For Sellers", ka: "გამყიდველებისთვის" },
  "landing.howItWorks.step1.title": { en: "Browse Tips", ka: "დაათვალიერე ტიპები" },
  "landing.howItWorks.step1.desc": { en: "Explore trending betting slips from expert tipsters", ka: "აღმოაჩინე ტრენდული ფსონების სლიპები ექსპერტი ტიპსტერებისგან" },
  "landing.howItWorks.step2.title": { en: "Purchase", ka: "შეიძინე" },
  "landing.howItWorks.step2.desc": { en: "Buy tips for ₾10 - pay only if they win", ka: "იყიდე ტიპები ₾10-ად - გადაიხადე მხოლოდ თუ მოიგებენ" },
  "landing.howItWorks.step3.title": { en: "Win Together", ka: "მოიგე ერთად" },
  "landing.howItWorks.step3.desc": { en: "Get automatic refunds for losing tips", ka: "მიიღე ავტომატური დაბრუნება წაგებული ტიპებისთვის" },
  "landing.howItWorks.seller.step1.title": { en: "Create Slip", ka: "შექმენი სლიპი" },
  "landing.howItWorks.seller.step1.desc": { en: "Build your betting slip with expert predictions", ka: "შექმენი შენი ფსონების სლიპი ექსპერტული პროგნოზებით" },
  "landing.howItWorks.seller.step2.title": { en: "List for Sale", ka: "განათავსე გასაყიდად" },
  "landing.howItWorks.seller.step2.desc": { en: "Share your slip on the marketplace at ₾10", ka: "გააზიარე შენი სლიპი საბაზროზე ₾10-ად" },
  "landing.howItWorks.seller.step3.title": { en: "Earn Revenue", ka: "გამოიმუშავე" },
  "landing.howItWorks.seller.step3.desc": { en: "Get paid for every winning tip sold", ka: "მიიღე გადახდა თითო გაყიდული გამარჯვებული ტიპისთვის" },
  
  "landing.stats.activeUsers": { en: "Active Users", ka: "აქტიური მომხმარებლები" },
  "landing.stats.tipsShared": { en: "Tips Shared", ka: "გაზიარებული ტიპები" },
  "landing.stats.winRate": { en: "Win Rate", ka: "გამარჯვების ტემპი" },
  "landing.stats.totalPayouts": { en: "Total Payouts", ka: "მთლიანი გადახდები" },
  
  "landing.cta.title": { en: "Ready to Start Winning?", ka: "მზად ხარ გამარჯვებისთვის?" },
  "landing.cta.subtitle": { en: "Join thousands of smart bettors using Tipster", ka: "შემოგვიერთდი ათასობით ჭკვიან ფსონების მოთამაშეს Tipster-ზე" },
  "landing.cta.button": { en: "Start Now - It's Free", ka: "დაიწყე ახლა - უფასოა" },
  
  // Footer
  "footer.tagline": { en: "Your trusted betting tips marketplace", ka: "შენი სანდო ფსონების საბაზრო" },
  "footer.product": { en: "Product", ka: "პროდუქტი" },
  "footer.features": { en: "Features", ka: "ფუნქციები" },
  "footer.pricing": { en: "Pricing", ka: "ფასები" },
  "footer.company": { en: "Company", ka: "კომპანია" },
  "footer.about": { en: "About", ka: "ჩვენს შესახებ" },
  "footer.blog": { en: "Blog", ka: "ბლოგი" },
  "footer.careers": { en: "Careers", ka: "კარიერა" },
  "footer.support": { en: "Support", ka: "მხარდაჭერა" },
  "footer.helpCenter": { en: "Help Center", ka: "დახმარების ცენტრი" },
  "footer.contact": { en: "Contact", ka: "კონტაქტი" },
  "footer.faq": { en: "FAQ", ka: "ხშირი კითხვები" },
  "footer.legal": { en: "Legal", ka: "იურიდიული" },
  "footer.privacy": { en: "Privacy", ka: "კონფიდენციალურობა" },
  "footer.terms": { en: "Terms", ka: "პირობები" },
  "footer.responsible": { en: "Responsible Gambling", ka: "პასუხისმგებელი აზარტული თამაშები" },
  "footer.rights": { en: "All rights reserved.", ka: "ყველა უფლება დაცულია." },
  
  // CreateSlip Page
  "create.title": { en: "Create Betting Slip", ka: "შექმენი ფსონის სლიპი" },
  "create.buildSlip": { en: "Build Your Slip", ka: "შექმენი შენი სლიპი" },
  "create.selectMatches": { en: "Select matches and build your betting slip", ka: "აირჩიე მატჩები და შექმენი შენი ფსონის სლიპი" },
  "create.availableMatches": { en: "Available Matches", ka: "ხელმისაწვდომი მატჩები" },
  "create.yourSlip": { en: "Your Slip", ka: "შენი სლიპი" },
  "create.totalOdds": { en: "Total Odds", ka: "მთლიანი კოეფიციენტი" },
  "create.potentialPayout": { en: "Potential Payout", ka: "სავარაუდო მოგება" },
  "create.listPrice": { en: "List Price", ka: "გასაყიდი ფასი" },
  "create.clearAll": { en: "Clear All", ka: "წაშლა" },
  "create.listForSale": { en: "List for Sale", ka: "განათავსე გასაყიდად" },
  "create.emptySlip": { en: "No selections yet", ka: "ჯერ არაფერია არჩეული" },
  "create.emptySlipDesc": { en: "Add matches from the available matches to create your betting slip", ka: "დაამატე მატჩები ხელმისაწვდომი მატჩებიდან შენი ფსონის სლიპის შესაქმნელად" },
  "create.slipListed": { en: "Slip Listed Successfully", ka: "სლიპი წარმატებით განთავსდა" },
  "create.slipListedDesc": { en: "Your betting slip has been listed for ₾10", ka: "შენი ფსონის სლიპი განთავსდა ₾10-ად" },
  "create.addSelection": { en: "Add at least one selection", ka: "დაამატე მინიმუმ ერთი არჩევანი" },
  "create.vs": { en: "vs", ka: "vs" },
  "create.win": { en: "Win", ka: "მოგება" },
  "create.draw": { en: "Draw", ka: "ფრე" },
  
  // Explore Page
  "explore.title": { en: "Explore", ka: "აღმოაჩინე" },
  "explore.subtitle": { en: "Browse trending slips with leaderboard", ka: "დაათვალიერე ტრენდული სლიპები ლიდერბორდით" },
  "explore.trendingSlips": { en: "Trending Slips", ka: "ტრენდული სლიპები" },
  "explore.topTipsters": { en: "Top Tipsters", ka: "ტოპ ტიპსტერები" },
  "explore.rank": { en: "Rank", ka: "რანგი" },
  "explore.tipster": { en: "Tipster", ka: "ტიპსტერი" },
  "explore.winRate": { en: "Win Rate", ka: "გამარჯვების %" },
  "explore.totalSales": { en: "Total Sales", ka: "მთლიანი გაყიდვები" },
  "explore.wins": { en: "wins", ka: "გამარჯვებები" },
  "explore.sales": { en: "sales", ka: "გაყიდვები" },
  "explore.matches": { en: "matches", ka: "მატჩები" },
  "explore.odds": { en: "Odds", ka: "კოეფიციენტი" },
  "explore.potential": { en: "Potential", ka: "სავარაუდო მოგება" },
  "explore.viewDetails": { en: "View Details", ka: "ნახე დეტალები" },
  "explore.purchase": { en: "Purchase", ka: "შეიძინე" },
  "explore.by": { en: "by", ka: "-ის მიერ" },
  
  // Profile Page
  "profile.mySlips": { en: "My Slips", ka: "ჩემი სლიპები" },
  "profile.purchased": { en: "Purchased", ka: "შეძენილი" },
  "profile.created": { en: "Created", ka: "შექმნილი" },
  "profile.stats": { en: "Stats", ka: "სტატისტიკა" },
  "profile.totalWins": { en: "Total Wins", ka: "მთლიანი გამარჯვებები" },
  "profile.winRate": { en: "Win Rate", ka: "გამარჯვების %" },
  "profile.totalEarnings": { en: "Total Earnings", ka: "მთლიანი შემოსავალი" },
  "profile.activeSlips": { en: "Active Slips", ka: "აქტიური სლიპები" },
  "profile.slipsSold": { en: "Slips Sold", ka: "გაყიდული სლიპები" },
  "profile.avgOdds": { en: "Avg Odds", ka: "საშუალო კოეფ." },
  "profile.status": { en: "Status", ka: "სტატუსი" },
  "profile.pending": { en: "Pending", ka: "მიმდინარე" },
  "profile.won": { en: "Won", ka: "მოგებული" },
  "profile.lost": { en: "Lost", ka: "წაგებული" },
  "profile.outcome": { en: "Outcome", ka: "შედეგი" },
  "profile.payout": { en: "Payout", ka: "მოგება" },
  "profile.refunded": { en: "Refunded", ka: "დაბრუნებული" },
  "profile.earnings": { en: "Earnings", ka: "შემოსავალი" },
  "profile.noSlips": { en: "No slips yet", ka: "ჯერ არ არის სლიპები" },
  "profile.noPurchased": { en: "You haven't purchased any slips yet. Visit the Explore page to browse available tips.", ka: "ჯერ არ გაქვს შეძენილი სლიპები. ეწვიე აღმოჩენის გვერდს ხელმისაწვდომი ტიპების დასათვალიერებლად." },
  "profile.noCreated": { en: "You haven't created any slips yet. Start creating your first betting slip!", ka: "ჯერ არ შექმენი სლიპები. დაიწყე შენი პირველი ფსონის სლიპის შექმნა!" },
  
  // Wallet Page
  "wallet.title": { en: "Wallet", ka: "საფულე" },
  "wallet.availableBalance": { en: "Available Balance", ka: "ხელმისაწვდომი ბალანსი" },
  "wallet.fundsAvailable": { en: "Funds available for purchases and withdrawals", ka: "თანხა ხელმისაწვდომია შესაძენად და გასატანად" },
  "wallet.withdraw": { en: "Withdraw", ka: "გატანა" },
  "wallet.addFunds": { en: "Add Funds", ka: "დაამატე თანხა" },
  "wallet.amount": { en: "Amount", ka: "თანხა" },
  "wallet.enterAmount": { en: "Enter amount", ka: "შეიყვანე თანხა" },
  "wallet.transactionHistory": { en: "Transaction History", ka: "ტრანზაქციების ისტორია" },
  "wallet.fundsAdded": { en: "Funds added", ka: "თანხა დაემატა" },
  "wallet.purchasedSlip": { en: "Purchased slip", ka: "შეძენილი სლიპი" },
  "wallet.winningPayout": { en: "Winning slip payout", ka: "მოგებული სლიპის გადახდა" },
  "wallet.slipSalesEarnings": { en: "Slip sales earnings", ka: "სლიპების გაყიდვის შემოსავალი" },
  "wallet.invalidAmount": { en: "Invalid Amount", ka: "არასწორი თანხა" },
  "wallet.enterValidAmount": { en: "Please enter a valid amount to add", ka: "გთხოვთ შეიყვანოთ სწორი თანხა დასამატებლად" },
  "wallet.fundsAddedSuccess": { en: "Funds Added", ka: "თანხა დაემატა" },
  "wallet.fundsAddedDesc": { en: "has been added to your wallet", ka: "დაემატა თქვენს საფულეს" },
  "wallet.withdrawInitiated": { en: "Withdrawal Initiated", ka: "გატანა დაიწყო" },
  "wallet.withdrawDesc": { en: "withdrawal to", ka: "გატანა" },
  "wallet.submitted": { en: "has been submitted", ka: "წარდგენილია" },
  "wallet.selectPayment": { en: "Select Payment Method", ka: "აირჩიე გადახდის მეთოდი" },
  "wallet.applePayment": { en: "Pay with Apple Pay", ka: "გადაიხადე Apple Pay-ით" },
  "wallet.paypalPayment": { en: "Pay with PayPal", ka: "გადაიხადე PayPal-ით" },
  "wallet.cardPayment": { en: "Pay with Card", ka: "გადაიხადე ბარათით" },
  "wallet.cardNumber": { en: "Card Number", ka: "ბარათის ნომერი" },
  "wallet.expiryDate": { en: "Expiry Date", ka: "ვადა" },
  "wallet.nameOnCard": { en: "Name on Card", ka: "სახელი ბარათზე" },
  "wallet.completePayment": { en: "Complete Payment", ka: "დაასრულე გადახდა" },
  "wallet.withdrawFunds": { en: "Withdraw Funds", ka: "გაიტანე თანხა" },
  "wallet.amountToWithdraw": { en: "Amount to Withdraw", ka: "გასატანი თანხა" },
  "wallet.max": { en: "Max", ka: "მაქს" },
  "wallet.availableBalanceText": { en: "Available balance", ka: "ხელმისაწვდომი ბალანსი" },
  "wallet.selectWithdrawal": { en: "Select Withdrawal Method", ka: "აირჩიე გატანის მეთოდი" },
  "wallet.bankTransfer": { en: "Bank Transfer", ka: "საბანკო გადარიცხვა" },
  "wallet.add": { en: "Add", ka: "დამატება" },
  "wallet.cardNumberPlaceholder": { en: "1234 5678 9012 3456", ka: "1234 5678 9012 3456" },
  "wallet.expiryPlaceholder": { en: "MM/YY", ka: "ММ/ წწ" },
  "wallet.cvv": { en: "CVV", ka: "CVV" },
  "wallet.cvvPlaceholder": { en: "123", ka: "123" },
  "wallet.namePlaceholder": { en: "John Doe", ka: "სახელი გვარი" },
  "wallet.dialogAddTitle": { en: "Add", ka: "დაამატე" },
  
  // Header language mobile labels
  "header.language.en.short": { en: "ENG", ka: "ENG" },
  "header.language.ka.short": { en: "ქარ", ka: "ქარ" },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const stored = localStorage.getItem("tipster-language");
    return (stored === "ka" || stored === "en") ? stored : "en";
  });

  useEffect(() => {
    localStorage.setItem("tipster-language", language);
  }, [language]);

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
