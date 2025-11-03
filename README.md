# Photo Gallery App

A modern React application built with Vite that displays beautiful photos from the Lorem Picsum API with infinite scroll, detailed photo views, and responsive design.

## 🌟 Features

- **📸 Photo Grid Display**: Responsive grid layout showing photos with thumbnails and author information
- **♾️ Infinite Scroll**: Automatically loads more photos as you scroll down
- **🔍 Photo Details**: Click any photo to view full-size image with detailed information
- **🧭 React Router**: Smooth navigation between gallery and detail views
- **📱 Responsive Design**: Optimized for both desktop and mobile devices
- **🎨 Tailwind CSS**: Modern, clean styling with utility-first CSS framework
- **⚡ Fast Loading**: Optimized images with loading states and error handling
- **♿ Accessibility**: Keyboard navigation and screen reader support

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **React Router Dom** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Lorem Picsum API** - High-quality random photos

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone [your-repo-url]
cd photo-gallery-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/          # Reusable React components
│   ├── PhotoCard.jsx   # Individual photo card component
│   ├── PhotoGrid.jsx   # Photo grid with infinite scroll
│   ├── LoadingSpinner.jsx # Loading indicator component
│   └── ErrorMessage.jsx   # Error state component
├── pages/              # Page components
│   ├── Home.jsx        # Main gallery page
│   └── PhotoDetail.jsx # Individual photo detail page
├── hooks/              # Custom React hooks
│   ├── usePhotos.js    # Photo fetching logic
│   └── useInfiniteScroll.js # Infinite scroll logic
├── App.jsx             # Main app component with routing
└── main.jsx            # App entry point
```

## 🎯 API Integration

The app uses the [Lorem Picsum API](https://picsum.photos/) to fetch photos:

- **Photo List**: `https://picsum.photos/v2/list?page={page}&limit={limit}`
- **Photo Info**: `https://picsum.photos/id/{id}/info`
- **Photo Images**: `https://picsum.photos/id/{id}/{width}/{height}`

## 🎨 Features Implementation

### Infinite Scroll
- Detects when user scrolls near bottom of page
- Automatically fetches next page of photos
- Shows loading indicators during fetch
- Handles end-of-list gracefully

### Photo Details
- Full-size image display
- Photo metadata (author, dimensions, etc.)
- Placeholder descriptions for enhanced UX
- Share and download functionality

### Error Handling
- Network error recovery
- Image loading fallbacks
- User-friendly error messages
- Retry functionality

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interactions
- Optimized for various screen sizes

## 🏗️ Build Commands

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Linting
npm run lint         # Run ESLint
```

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The `dist` folder will contain optimized production files ready for deployment.

### Deployment Options

1. **Vercel**: Connect your GitHub repo for automatic deployments
2. **Netlify**: Drag and drop the `dist` folder or connect repo
3. **GitHub Pages**: Use GitHub Actions for automated deployment
4. **Heroku**: Deploy using Node.js buildpack

### Environment Variables

No environment variables are required for basic functionality. The app uses public APIs.

## 📊 Performance Features

- **Lazy Loading**: Images load as they come into viewport
- **Optimized Images**: Multiple resolution support
- **Code Splitting**: Components loaded on demand
- **Caching**: Browser caching for API responses
- **Error Boundaries**: Graceful error handling

## 🔧 Customization

### Modify Photos Per Page
Edit the limit in `src/hooks/usePhotos.js`:
```javascript
const { photos, loading, error, hasMore, loadMore, refresh } = usePhotos(30); // Change from 20 to 30
```

### Styling Customization
Modify Tailwind classes in components or extend the theme in `tailwind.config.js`.

### API Endpoints
Replace Lorem Picsum API calls in `usePhotos.js` with your preferred photo API.

## 🐛 Troubleshooting

### Common Issues

1. **Tailwind styles not loading**: Ensure PostCSS configuration is correct
2. **API errors**: Check network connection and API availability
3. **Routing issues**: Verify React Router setup and browser history support

### Debug Mode

Enable console logging in hooks for debugging:
```javascript
console.log('Photos loaded:', photos.length);
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🔗 Links

- [Live Demo](#) - Add your deployment URL here
- [Lorem Picsum API](https://picsum.photos/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
