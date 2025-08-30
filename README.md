# Tic Tac Toe Game

A modern, responsive tic-tac-toe game built with Next.js, Tailwind CSS, and shadcn/ui components.

## Features

- 🎮 **Complete Game Logic**: Full tic-tac-toe gameplay with win detection and draw handling
- 🎨 **Modern UI**: Beautiful design using shadcn/ui components and Tailwind CSS
- 🌙 **Dark Mode Support**: Automatic dark/light mode based on system preferences
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- ⚡ **Fast Performance**: Built with Next.js 15 and optimized for speed
- 🔄 **Game Reset**: Easy game restart functionality
- 🎯 **Visual Feedback**: Clear status indicators and hover effects

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Language**: JavaScript (React)

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** and navigate to `http://localhost:3000`

## How to Play

1. The game starts with player X
2. Click on any empty square to place your mark (X or O)
3. Players alternate turns
4. Get three of your marks in a row (horizontally, vertically, or diagonally) to win
5. If all squares are filled without a winner, the game is a draw
6. Click "New Game" to start over

## Game Features

- **Win Detection**: Automatically detects winning combinations
- **Draw Detection**: Identifies when the game ends in a draw
- **Turn Indicator**: Shows whose turn it is
- **Disabled Squares**: Prevents clicking on already filled squares
- **Game History**: Tracks all moves (ready for future enhancements)

## Project Structure

```
react_tic-tac-toe/
├── app/
│   ├── globals.css          # Global styles and CSS variables
│   ├── layout.js            # Root layout component
│   └── page.js              # Main game component
├── components/
│   └── ui/                  # shadcn/ui components
│       ├── button.jsx       # Button component
│       └── card.jsx         # Card component
├── lib/
│   └── utils.js             # Utility functions
└── public/                  # Static assets
```

## Customization

The game is highly customizable through:

- **Colors**: Modify CSS variables in `app/globals.css`
- **Styling**: Update Tailwind classes in `app/page.js`
- **Components**: Add more shadcn/ui components as needed
- **Game Logic**: Extend the game with additional features

## Deployment

This project can be easily deployed to Vercel, Netlify, or any other hosting platform that supports Next.js applications.

## License

This project is open source and available under the MIT License.
