# Tipster Platform Design Guidelines

## Design Philosophy
Mobile-first, minimalist aesthetic with laconic design language. Clean layouts with plenty of white space, bold typography for key messages, and high-contrast CTAs. Visual clarity and quick comprehension are paramount - users should grasp concepts in seconds.

## Typography Hierarchy
- **Headlines**: Punchy, large and bold for immediate impact
- **Body Text**: Short paragraphs, scannable bullet points to avoid information overload
- **Data Points**: Emphasized text for critical information (odds, prices, win rates) using slightly larger font or weight
- **Labels**: Clear, user-friendly language avoiding complex betting jargon where possible

## Layout System & Spacing
Use Tailwind spacing units: **2, 4, 6, 8, 12, 16, 20** for consistent rhythm
- Mobile: Single column stacking, generous vertical spacing between sections
- Desktop: 2-3 column grids for card layouts, maintaining clean separation
- Sections: py-12 on mobile, py-20 on desktop for breathing room

## Navigation
Minimalist top navigation bar with Tipster logo and login/signup buttons. Consider overlay menu for mobile. Navigation should be unobtrusive on landing page to maintain focus on conversion.

## Landing Page Structure
1. **Hero Section** (80-90vh): 
   - Striking background image (subtle sports-related graphic)
   - Bold tagline: "Never pay for a losing bet slip again"
   - Large, high-contrast CTA button ("Get Started")
   - Visual overlay ensuring text readability

2. **How It Works** (3-step illustration):
   - Simple icons with one-sentence descriptions
   - Steps: "Create a slip", "Buy a slip", "Win or Refund"
   - Grid layout: 3 columns on desktop, stacked on mobile

3. **Key Features** (Icon grid, 2x2 or 4-column):
   - "Only Pay if it Wins" - Risk-free tips with refund guarantee
   - "Earn from Your Tips" - Creator earnings opportunity
   - "Real-time Odds" - Live market data
   - "Top Tipsters Leaderboard" - Competition and trust
   - Each feature: minimal icon + short blurb

4. **Social Proof**:
   - Statistics: successful slips sold, total payouts
   - Leaderboard teaser: Top 3 tipsters with win rates
   - Testimonials if applicable

5. **Footer**: About, Contact, FAQ links, app download buttons

## Explore Bet Slips Page

### Filter Bar (Sticky)
Horizontal menu with:
- Search field
- Sport filter pills with icons (basketball, football, soccer, etc.)
- Date filters ("Today's games", "This Week")
- Sort options (highest odds, most popular, newest)
- "Reset Filters" button

### Bet Slip Cards
Grid layout: 1 column mobile, 2-3 columns desktop

**Card Elements** (in order):
1. Slip title/summary (e.g., "Parlay: Lakers win & Chiefs win")
2. Sport/League icons (visual tags for quick recognition)
3. **Odds display** (prominent): "Odds: 5.2x" with example payout "$10 → $52"
4. **Price badge**: "Price: $5" + "Only pay on win" indicator
5. Creator info: Small avatar, username, performance metric (star rating/win %)
6. "View Details" CTA button

**Card styling**: Light background, subtle shadow/border, clean separation between elements

### UX Elements
- Infinite scroll or "Load more" pagination
- Loading skeleton cards during fetch
- Empty state: Illustration + message with guidance to adjust filters or create slip

## Bet Slip Detail Page

### Two-Column Layout (stacks on mobile)

**Left Panel - Slip Details:**
1. **Combined odds** at top: "Combined Odds: 3.51x"
2. **Bet legs list**: Each leg shows:
   - Event name (e.g., "Lakers vs Warriors")
   - Selection + odds (e.g., "Lakers to win – 1.8x")
   - Sport/league icon
3. **Creator's Note** (collapsible): "Tipster's Insight" section
4. **Countdown timer**: "Starts in 2h 15m" until earliest event

**Right Sidebar - Purchase Summary:**
1. **Price display**: Large, clear pricing
2. **Refund guarantee**: "You will only be charged if this tip wins" with tooltip
3. **"Buy Slip" button**: Standout color, fixed bottom bar on mobile
4. **Creator stats card**: Avatar, name, win rate, total slips, rating (e.g., "65% win rate, ⭐4.8/5")
5. Link to full creator profile

### Confirmation Modal
After clicking Buy:
- Summary: "Confirm Purchase – [Slip Name] for $5"
- Reminder: "You will only be charged if the slip wins"
- Final confirm button
- Success toast: "Slip purchased. We'll notify you of the result."

## Component Library

### Buttons
- **Primary CTA**: Large, high-contrast (for Buy, Sign Up actions)
- **Secondary**: Outlined or ghost style for less critical actions
- **Icon buttons**: For quick actions (cart, favorite)
- Buttons on images: Blurred background for readability

### Cards
- **Bet Slip Cards**: Minimal design, distinct sections for each data point
- **Info Cards**: Light background, subtle elevation
- **Stat Cards**: Emphasis on numbers with supporting labels

### Icons
Use consistent icon library (Heroicons or similar) via CDN
- Sport icons for quick recognition
- Action icons (cart, profile, filters)
- Status badges (live, completed, refunded)

### Badges & Labels
- Sport tags (colored or icon-based)
- Status indicators ("Live", "Settled", "Refunded")
- "Only pay on win" reminder badges
- Parlay indicators ("2-leg parlay")

## Color Strategy
(To be defined by engineer - focus on high contrast for CTAs and clear hierarchy)

## Images
**Hero Section**: Large, impactful sports-related background image with subtle overlay for text readability. Should evoke excitement and trust.

**Profile/Creator Images**: Avatar circles for tipster profiles, scalable from small (card thumbnails) to larger (profile pages)

**Empty States**: Friendly illustrations for no results/content scenarios

## Responsive Breakpoints
- Mobile-first approach
- Cards stack vertically on mobile
- Multi-column grids on tablet (md:) and desktop (lg:)
- Fixed bottom CTAs on mobile for critical actions
- Sticky filter bars collapse or become dropdowns on mobile

## Interactive States
- **Loading**: Skeleton cards, spinner overlays
- **Empty**: Helpful messages with next-action suggestions
- **Error**: Clear error states with recovery options
- **Success**: Toast notifications for confirmations
- Minimal animations - focus on clarity over flash