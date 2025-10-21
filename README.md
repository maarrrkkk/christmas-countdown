# 🎄 Christmas Countdown Timer

A beautiful, responsive Christmas countdown website with dynamic time-based backgrounds and festive animations. Built with Next.js, TypeScript, and Tailwind CSS.

**Created by [WEB Dev Coder (WDC)](https://web-dev-coders.vercel.app/home)**

## ✨ Features

- **Real-time Countdown**: Live countdown to Christmas Day (December 25th)
- **Dynamic Backgrounds**: Automatically changes based on time of day:
  - 🌅 **Morning/Sunrise (6 AM - 12 PM)**: Warm orange-to-blue gradient
  - 🎄 **Afternoon (12 PM - 6 PM)**: Festive red-to-green Christmas gradient
  - 🌙 **Evening/Night (6 PM - 6 AM)**: Dark starry sky with twinkling stars and shooting stars
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Festive Animations**: Twinkling stars, falling shooting stars, and smooth transitions
- **No Navigation**: Clean, focused design with only a footer

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or later
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/christmas-countdown.git
cd christmas-countdown
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the countdown!

## 🎨 Customization

### Changing the Target Date

The countdown is set to Christmas Day (December 25th). To change this, modify the date in `src/app/page.tsx`:

```typescript
let christmas = new Date(currentYear, 11, 25); // Month is 0-indexed, so 11 = December
```

### Adjusting Time-based Backgrounds

Background transitions occur at these times:
- Morning: 6:00 AM - 12:00 PM
- Afternoon: 12:00 PM - 6:00 PM
- Night: 6:00 PM - 6:00 AM

To modify these times, update the hour conditions in the `updateBackground` function.

### Styling

The project uses Tailwind CSS for styling. All styles are defined in the component files and `src/app/globals.css`.

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: CSS keyframes and Tailwind animations
- **Icons**: Unicode emojis

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (text-3xl, gap-4, p-4)
- **Tablet**: 640px - 768px (text-4xl, gap-6, p-8)
- **Desktop**: 768px - 1024px (text-5xl, gap-8, p-20)
- **Large Desktop**: > 1024px (text-6xl, gap-8, p-20)

## 🎯 Project Structure

```
christmas-countdown/
├── src/
│   ├── app/
│   │   ├── globals.css          # Global styles and animations
│   │   ├── layout.tsx           # Root layout
│   │   ├── page.tsx             # Main countdown page
│   │   └── favicon.ico
│   └── components/
│       └── footer.tsx           # Footer component
├── public/                      # Static assets
├── package.json
├── tailwind.config.ts
├── next.config.ts
└── README.md
```

## 🌟 Features in Detail

### Dynamic Background System
The background automatically updates every second based on the current hour:
- Uses `new Date().getHours()` to detect time
- Smooth gradient transitions between time periods
- Night mode includes animated stars and shooting stars

### Countdown Logic
- Calculates time difference to next Christmas
- Handles year rollover automatically
- Updates every second for real-time accuracy
- Displays days, hours, minutes, and seconds

### Animations
- **Stars**: Twinkling effect with `animate-ping`
- **Shooting Stars**: Falling animation with slight rotations for natural movement
- **Responsive**: All animations scale appropriately across devices

## 🤝 Contributing

This is a public project! Feel free to:

1. Fork the repository
2. Create a feature branch
3. Make your improvements
4. Submit a pull request

### Ideas for Contributions
- Add sound effects for countdown milestones
- Implement different holiday themes
- Add localization for multiple languages
- Create a settings panel for customization
- Add more animated elements

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- Icons from Unicode emoji set

---

**Happy Holidays! 🎅✨**
