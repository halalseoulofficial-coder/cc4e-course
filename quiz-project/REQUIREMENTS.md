# Coffee Personality Quiz - Requirements

## Personality → Coffee Pairings (4 results)

| Personality | Coffee | Tagline |
|-------------|--------|---------|
| Bold Adventurer | Double Espresso | "You live for intensity" |
| Cozy Classic | Medium Roast Drip | "Comfort in every cup" |
| Sweet Enthusiast | Caramel Latte | "Life's too short for bitter" |
| Indulgent Treat | Mocha with Whip | "Coffee is dessert" |

## Result Display
- **Single recommendation** - Show only the top personality match
- Example: "You're a Bold Adventurer! Your coffee: Double Espresso."

## Visual Style
- **Warm & Cozy** (Style 4)
- Earth tones, soft gradients, inviting feel
- Serif fonts (Playfair Display for headings, Lora for body)
- Colors: warm browns, creams, soft coffee tones
- Rounded cards, gentle shadows

## Images
- Each result shows a coffee photo
- Images stored in `public/images/`
  - `bold-adventurer.jpg` - Dramatic espresso with rich crema
  - `cozy-classic.jpg` - Warm coffee mug with cookies
  - `sweet-enthusiast.jpg` - Latte art on wooden table
  - `indulgent-treat.jpg` - Iced mocha with layered chocolate and cream

## Icons
- Emoji icons next to each answer option for visual polish

## Quiz Questions (5 questions, lifestyle & preferences style)

### Q1: Your ideal weekend morning looks like...
- 🥾 Hiking a new trail before sunrise → Bold Adventurer
- 📖 Curled up with a book and a blanket → Cozy Classic
- 🧁 Baking something sweet with music on → Sweet Enthusiast
- 🛁 Sleeping in, then a long bath and treats → Indulgent Treat

### Q2: You're picking a vacation. Where are you going?
- 🏔️ Backpacking through rugged mountains → Bold Adventurer
- 🏡 A quiet cabin by a lake → Cozy Classic
- 🎡 A charming town with amazing bakeries → Sweet Enthusiast
- 🏨 A luxury resort with room service → Indulgent Treat

### Q3: Your friends would describe you as...
- 🔥 The one who's always up for anything → Bold Adventurer
- 🤗 The reliable, comforting one → Cozy Classic
- 🌸 The one who remembers everyone's birthday → Sweet Enthusiast
- ✨ The one who knows all the best restaurants → Indulgent Treat

### Q4: Pick a way to unwind after a long day:
- 🏃 An intense workout or run → Bold Adventurer
- 🕯️ Couch, candle, favorite show → Cozy Classic
- 🍰 Making (or eating) dessert → Sweet Enthusiast
- 🍫 A glass of wine and fancy chocolate → Indulgent Treat

### Q5: What matters most in a coffee shop?
- ⚡ Strong coffee, no frills → Bold Adventurer
- ☕ A warm, familiar spot where they know your order → Cozy Classic
- 🧋 Creative flavors and seasonal specials → Sweet Enthusiast
- 🍩 Amazing pastries and over-the-top drinks → Indulgent Treat

## Quiz Logic
- Each answer maps to one personality
- Tally up which personality is selected most across all 5 questions
- Display the winning personality as the single result
- In case of tie, use the answer from the last question as tiebreaker

## Tech Stack
- Next.js (JavaScript)
- Responsive design (works on mobile and desktop)
