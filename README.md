# 🌟 Star Wars Death Star Marketplace

> _"That's no moon... it's a space station marketplace!"_

A galactic e-commerce platform featuring the finest lightsabers and gear from across the Star Wars universe. Browse and shop for Jedi artifacts, Sith relics, Mandalorian equipment, and more from the comfort of your starship.

## ⚔️ Features

- **Galactic Inventory**: Browse thousands of lightsabers and Star Wars gear
- **Category Filtering**: Shop by faction (Jedi, Sith, Mandalorian, etc.)
- **Search & Sort**: Find exactly what you're looking for with advanced filtering
- **Authentication**: Secure user accounts powered by Clerk
- **Dark/Light Mode**: Switch between the light and dark sides of the Force
- **Responsive Design**: Optimized for all viewports and devices
- **Real-time Updates**: Product catalog updates as you browse

## 🚀 Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org) with App Router
- **Language**: TypeScript
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com)
- **Authentication**: [Clerk](https://clerk.com)
- **Theme**: next-themes for dark mode support
- **Performance**: Turbopack for lightning-fast development

## 🛠️ Getting Started

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd star_wars_death_star
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env.local
   # Add your Clerk API keys and other environment variables
   ```

4. **Run the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to start shopping!

## 📁 Project Structure

```
star_wars_death_star/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Authentication routes
│   ├── admin/             # Admin dashboard
│   ├── dashboard/         # User dashboard
│   └── user-profile/      # User profile management
├── components/            # Reusable React components
├── data/                  # Static data and product catalog
├── types/                 # TypeScript type definitions
└── public/                # Static assets
```

## 🎯 Available Routes

- `/` - Main marketplace with product grid
- `/login` - User authentication
- `/dashboard` - User dashboard
- `/admin` - Admin panel (protected)
- `/user-profile` - Profile management
- `/about` - About the marketplace

## 🌌 Product Categories

- **Jedi Gear** - Lightsabers and Jedi artifacts
- **Sith Relics** - Dark side weapons and items
- **Droid Parts** - Mechanical components and upgrades
- **Starship Upgrades** - Ship modifications and parts
- **Bounty Hunter Kit** - Professional hunting equipment
- **Cantina Supplies** - Social and entertainment items
- **Outer Rim Apparel** - Clothing and accessories

## 🚀 Deployment

Deploy easily on [Vercel](https://vercel.com/new):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=your-repo-url)

## 🤝 Contributing

Contributions are welcome! Whether you're from the Rebel Alliance or the Galactic Empire, all are welcome to help improve this marketplace.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

_May the Force be with you!_ ⭐
