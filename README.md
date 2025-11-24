# EduQuest Rural - Gamified Learning Platform

A comprehensive educational platform designed specifically for rural education, featuring gamified learning experiences, Pomodoro technique integration, and STEM-focused modules.

## 🌟 Features

### Core Functionality
- **Dashboard**: Personalized learning dashboard with progress tracking
- **STEM Modules**: Physics, Chemistry, Biology, and Mathematics modules
- **Teacher Portal**: Student progress monitoring and management
- **Leaderboard**: Local rankings and achievement system
- **Scholars Mode**: Pomodoro technique integration for focused learning

### Unique Features
- **Scholars Mode**: Distraction-free learning with Pomodoro technique
- **Gamified Learning**: Interactive simulations and achievement games
- **Rural-Focused**: Optimized for low-bandwidth and offline capabilities
- **Multi-modal Learning**: Learn, Quiz, and Play options for each module
- **Progress Tracking**: Real-time progress monitoring and analytics

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd eduquest-rural
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.tsx      # Main layout wrapper
│   ├── Sidebar.tsx     # Navigation sidebar
│   ├── Header.tsx     # Top header bar
│   └── ...
├── pages/              # Page components
│   ├── Dashboard.tsx   # Main dashboard
│   ├── Modules.tsx    # STEM modules listing
│   ├── TeacherPortal.tsx # Teacher interface
│   ├── Leaderboard.tsx # Rankings page
│   └── ModuleDetail.tsx # Individual module pages
├── contexts/           # React contexts
│   └── ScholarsModeContext.tsx # Pomodoro functionality
├── store/              # State management
│   └── useStore.ts     # Zustand store
├── api/                # API layer
│   └── mockData.ts     # Mock data and API functions
└── App.tsx            # Main app component
```

## 🎯 Key Components

### Scholars Mode
- **Pomodoro Integration**: 25-minute focus sessions with 5-minute breaks
- **Distraction Blocking**: Prevents notifications during focus time
- **Session Management**: Automatic session switching and progress tracking
- **Confirmation Dialogs**: User-friendly activation/deactivation

### STEM Modules
- **Physics**: Force and Motion fundamentals
- **Chemistry**: Periodic Table and chemical elements
- **Biology**: Cell structure and cellular processes
- **Mathematics**: Algebraic expressions and equations

### Learning Modes
- **Learn**: Interactive content and topic exploration
- **Quiz**: Knowledge testing with immediate feedback
- **Play**: Gamified simulations and achievement games

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Zustand** for state management
- **Lucide React** for icons

### Development Tools
- **Create React App** for build tooling
- **ESLint** for code linting
- **TypeScript** for type safety

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop computers
- Tablets
- Mobile devices
- Low-bandwidth connections

## 🎨 UI/UX Features

- **Modern Design**: Clean, intuitive interface
- **Smooth Animations**: Framer Motion powered transitions
- **Accessibility**: WCAG compliant design
- **Color Scheme**: Educational green theme with high contrast
- **Typography**: Inter font family for readability

## 🔧 Development

### Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

### Code Structure

- **Components**: Functional components with TypeScript
- **State Management**: Zustand for global state
- **Styling**: Tailwind CSS with custom design system
- **Routing**: React Router v6 with nested routes

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Environment Variables
Create a `.env` file in the root directory:
```
REACT_APP_API_URL=http://localhost:3001
REACT_APP_ENVIRONMENT=production
```

## 📊 Backend Integration

The application includes a mock API layer that simulates:
- User authentication and profiles
- Module progress tracking
- Quiz and assessment data
- Student analytics
- Achievement system

### API Endpoints (Mock)
- `GET /api/user/:id` - Get user profile
- `GET /api/students` - Get student list
- `GET /api/leaderboard` - Get rankings
- `POST /api/quiz/:moduleId` - Submit quiz
- `PUT /api/progress/:userId/:moduleId` - Update progress

## 🎓 Educational Features

### For Students
- Personalized learning paths
- Progress tracking and achievements
- Interactive content and simulations
- Gamified learning experiences
- Offline capability for rural areas

### For Teachers
- Student progress monitoring
- Performance analytics
- Quiz hosting capabilities
- Class management tools

## 🔮 Future Enhancements

### Planned Features
- **Offline Support**: PWA capabilities for rural connectivity
- **Multi-language**: Local language support
- **AI Integration**: Personalized learning recommendations
- **Real-time Collaboration**: Student-teacher interaction
- **Advanced Analytics**: Detailed learning insights

### Backend Development
- **Database Integration**: PostgreSQL/MongoDB
- **Authentication**: JWT-based user management
- **File Storage**: Content delivery optimization
- **API Development**: RESTful/GraphQL endpoints

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**EduQuest Rural** - Empowering rural education through technology! 🌟
