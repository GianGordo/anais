# Valentine's Day Website for Anais 💕

A beautiful, interactive Valentine's Day website to ask Anais to be your Valentine!

## Features

- **Animated Landing Page** - Beautiful entrance with floating hearts
- **Interactive Question** - "Will you be my Valentine?" with Yes/No buttons
- **Playful No Button** - The No button runs away, shrinks, transforms, and more!
- **Celebration Screen** - Confetti explosion and sweet messages when she says Yes

## Tech Stack

- React + Vite
- Framer Motion (animations)
- Canvas Confetti (celebration effects)

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Deploying to Vercel

### Option 1: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Option 2: Connect GitHub

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Vite and deploy

## Customization

- **Names**: Edit the names in `src/components/QuestionCard.jsx` and `src/components/Celebration.jsx`
- **Messages**: Customize the sweet messages in the `Celebration.jsx` component
- **Colors**: Adjust the Valentine color palette in `src/index.css`

## Made with 💖

Created with love by Gian for Anais
