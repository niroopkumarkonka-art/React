# ⚛️ React Applications Demo

A modern React application showcasing essential React hooks (`useState` and `useRef`) with three interactive components.

## 🎯 Features

### 1. **Counter Application** (useState)
- Interactive counter with increment, decrement, and reset buttons
- Prevents count from going below 0
- Real-time count display

### 2. **Live Character Counter** (useState)
- Real-time character counting
- Real-time word counting
- Live updates as you type
- Beautiful statistics display

### 3. **Stopwatch** (useState + useRef)
- Start/Stop/Reset functionality
- Uses `useRef` to store interval ID
- Time display in MM:SS format
- Running/Stopped status indicator

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/react-applications.git
cd react-applications

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will open at **http://localhost:3001/**

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
React/
├── src/
│   ├── App.jsx              # Main application component
│   ├── Counter.jsx          # Counter component with useState
│   ├── CharacterCounter.jsx # Character counter component
│   ├── Stopwatch.jsx        # Stopwatch component with useRef
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles
├── index.html               # HTML template
├── package.json             # Project dependencies
├── vite.config.js           # Vite configuration
└── README.md                # This file
```

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **CSS-in-JS** - Inline styling

## 📚 React Hooks Used

### useState
```javascript
// Counter and Character Counter
const [count, setCount] = useState(0);
```

### useRef
```javascript
// Stopwatch
const intervalRef = useRef(null);
intervalRef.current = setInterval(() => {...}, 1000);
```

## 🎨 Design Features

- Modern gradient background
- Responsive card-based layout
- Color-coded components
- Smooth animations and transitions
- Accessible UI with proper labels
- Mobile-friendly design

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

## 📝 Git Workflow

```bash
# View commit history
git log --oneline

# Check status
git status

# View staged changes
git diff --staged

# View unstaged changes
git diff

# Pull latest changes
git pull origin master

# Push changes to remote
git push origin master
```

## 🤝 Contributing

1. Create a new branch: `git checkout -b feature/your-feature`
2. Make your changes
3. Stage changes: `git add .`
4. Commit: `git commit -m "Add your message"`
5. Push: `git push origin feature/your-feature`
6. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as a React learning project demonstrating modern hook usage.

---

**Happy Coding! 🚀**
