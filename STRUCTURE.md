# Project Structure

```
base-metals-tracker/
│
├── app/                              # Next.js 15 App Router
│   ├── layout.tsx                    # Root layout with theme provider
│   ├── page.tsx                      # Home page (Base Metals)
│   ├── globals.css                   # Global styles and Tailwind
│   ├── charts/
│   │   └── page.tsx                  # Charts page (placeholder)
│   └── precious-metals/
│       └── page.tsx                  # Precious metals page (placeholder)
│
├── components/                       # React components
│   ├── footer.tsx                    # Footer with disclaimers and time
│   ├── market-status.tsx             # Market open/closed indicator
│   ├── metals-chart.tsx              # Price comparison chart (Recharts)
│   ├── metals-table.tsx              # Main data table with sorting/filtering
│   ├── navigation.tsx                # Top navigation with dark mode toggle
│   └── theme-provider.tsx            # Dark/light theme context provider
│
├── lib/                              # Utilities and API
│   ├── api.ts                        # API client with mock data fallback
│   └── utils.ts                      # Utility functions (formatting, etc.)
│
├── public/                           # Static assets
│   └── robots.txt                    # SEO robots file
│
├── .env.example                      # Environment variables template
├── .env.local                        # Local environment (gitignored)
├── .gitignore                        # Git ignore rules
├── DEPLOYMENT.md                     # Deployment guide
├── README.md                         # Project documentation
├── next.config.js                    # Next.js configuration
├── package.json                      # Dependencies and scripts
├── postcss.config.js                 # PostCSS configuration
├── tailwind.config.ts                # Tailwind CSS configuration
├── tsconfig.json                     # TypeScript configuration
└── vercel.json                       # Vercel deployment config
```

## Key Files

### Configuration Files
- **next.config.js**: Next.js configuration with optimizations
- **tailwind.config.ts**: Custom color palette and theme extensions
- **tsconfig.json**: TypeScript compiler options
- **package.json**: Dependencies and build scripts

### Application Files
- **app/layout.tsx**: Root layout with fonts, theme provider, navigation
- **app/page.tsx**: Main home page with metals table and features
- **app/globals.css**: Global styles, Tailwind directives, CSS variables

### Components
- **metals-table.tsx**: Interactive data table with sorting, filtering, search
- **metals-chart.tsx**: Bar chart visualization using Recharts
- **market-status.tsx**: Real-time market status with countdown
- **navigation.tsx**: Top navigation bar with dark mode toggle
- **footer.tsx**: Footer with current time and disclaimers
- **theme-provider.tsx**: Theme context for dark/light mode

### Library Files
- **lib/api.ts**: API integration, mock data generator, market status logic
- **lib/utils.ts**: Utility functions for formatting and styling

### Documentation
- **README.md**: Comprehensive project documentation
- **DEPLOYMENT.md**: Deployment guides for multiple platforms

## File Sizes (Approximate)

| File | Lines | Description |
|------|-------|-------------|
| metals-table.tsx | 280 | Main interactive table component |
| api.ts | 180 | API client and mock data |
| page.tsx | 120 | Home page layout |
| layout.tsx | 60 | Root layout configuration |
| market-status.tsx | 90 | Market status indicator |
| metals-chart.tsx | 80 | Chart visualization |
| navigation.tsx | 80 | Navigation bar |
| footer.tsx | 70 | Footer component |
| utils.ts | 50 | Utility functions |
| theme-provider.tsx | 60 | Theme management |

## Total Project Stats

- **Total TypeScript/TSX Files**: 13
- **Total Lines of Code**: ~1,150
- **Components**: 6
- **Pages**: 3
- **Dependencies**: 14
- **Dev Dependencies**: 6
- **Build Size**: <100KB gzipped
