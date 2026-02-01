# Daily Wage - Worker & Employer Connection App

A frontend-only React web app for connecting daily wage workers with job opportunities in India.

## 🚀 Project Structure

```
hackathon/
├── index.html              # Entry point (updated for React)
├── package.json            # Dependencies
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
├── .gitignore
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # Main app component with routing
    ├── index.css           # Tailwind imports
    ├── translations.js     # Language translations (Telugu, Hindi, Tamil)
    └── screens/
        ├── LanguageScreen.jsx       # Step 1: Language selection
        ├── HomeScreen.jsx           # Step 2: Role selection
        ├── WorkerJobsScreen.jsx     # Step 3a: Job listings for workers
        ├── JobDetailsScreen.jsx     # Step 3b: Job details & call button
        ├── JobProviderForm.jsx      # Step 3c: Job posting form
        └── SuccessScreen.jsx        # Final: Success confirmation
```

## 📋 Features

✅ **Language Support**: Telugu, Hindi, Tamil
✅ **Worker Flow**: Browse nearby jobs → View details → Call employer
✅ **Employer Flow**: Quick 30-second job posting → Success confirmation
✅ **Mobile-First Design**: Optimized for low-literacy users
✅ **Simple UI**: Large buttons, icons, minimal text
✅ **No Backend**: Pure frontend-only application

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first CSS
- **JavaScript** - Plain JS (no TypeScript)

## 📦 Setup Instructions

### Step 1: Install Dependencies

```bash
cd c:\Users\suren\OneDrive\Desktop\hackathon
npm install
```

### Step 2: Start Development Server

```bash
npm run dev
```

The app will automatically open at `http://localhost:5173`

### Step 3: Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

## 🎯 Application Flow

### Worker Journey
1. **Language Selection** → Choose Telugu/Hindi/Tamil
2. **Home Screen** → Click "I Need Work"
3. **Nearby Jobs** → Browse job cards with icons
4. **Job Details** → View wage, time, location
5. **Call Employer** → One-tap call button

### Employer Journey
1. **Language Selection** → Choose language
2. **Home Screen** → Click "I Need Worker"
3. **Job Form** → Fill: Title, Wage, Hours, Location, Phone
4. **Success Screen** → Confirmation message

## 🎨 Design Features

- **Gradient Background**: Purple to indigo
- **Large Icons**: For low-literacy users
- **Emoji Usage**: Universal understanding
- **Touch-Friendly**: Large buttons (56px+)
- **Color Coding**: 
  - Green for worker actions
  - Blue for employer actions
  - Purple for primary actions

## 📱 Screen Sizes

Optimized for:
- Mobile phones (320px+)
- Tablets (640px+)
- Responsive grid layout

## 🔄 Add More Jobs

Edit `src/screens/WorkerJobsScreen.jsx` - Update the `jobs` array with more job objects:

```javascript
{
  id: 7,
  icon: '🎨',
  title: 'पेंटिंग वर्क',
  wage: '₹550',
  time: '4 घंटे',
  location: '1.5 किमी दूर'
}
```

## 🌐 Add More Languages

Edit `src/translations.js` - Add new language object:

```javascript
es: {
  selectLanguage: 'Seleccionar idioma',
  // ... add all keys
}
```

Then add button in `LanguageScreen.jsx`:

```javascript
{ code: 'es', name: 'Español', flag: '🇪🇸' }
```

## 💡 Next Steps for Enhancement

- [ ] Add geolocation API for real nearby jobs
- [ ] Firebase integration for backend
- [ ] Payment gateway integration
- [ ] Worker profile system
- [ ] Rating system
- [ ] Push notifications
- [ ] Offline mode with service workers

## 📝 Notes for Beginners

- **All components are in `src/screens/`** - Easy to find and modify
- **No complex state management** - Uses basic React hooks
- **Tailwind classes** - Easy to change colors/sizes
- **Translations file** - All text is centralized
- **No API calls** - Pure frontend demonstration

## 🎓 Learning Resources

- [React Docs](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [ES6 JavaScript](https://javascript.info)

---

Built with ❤️ for the Hackathon
