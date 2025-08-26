# 🚀 DSA Practice Platform

A comprehensive **Data Structures and Algorithms** practice platform with **1000+ coding questions** and multi-language support. Perfect for interview preparation, competitive programming, and skill development.

## 🎯 **Features**

### **📚 Extensive Question Bank**
- ✅ **1000+ coding problems** across all difficulty levels
- ✅ **Categorized by topics**: Arrays, Strings, Trees, Graphs, DP, etc.
- ✅ **Difficulty levels**: Easy, Medium, Hard
- ✅ **Real interview questions** from top companies
- ✅ **Detailed explanations** and multiple solutions

### **💻 Multi-Language Support**
- ✅ **C** - Classic systems programming
- ✅ **C++** - Competitive programming favorite
- ✅ **Python** - Clean and readable syntax
- ✅ **Java** - Enterprise and interview standard
- ✅ **JavaScript** - Modern web development
- ✅ **Go** - Fast and efficient
- ✅ **Rust** - Memory-safe systems programming

### **🎨 Modern Interface**
- ✅ **Responsive design** - Works on all devices
- ✅ **Dark/Light theme** toggle
- ✅ **Code editor** with syntax highlighting
- ✅ **Real-time compilation** and testing
- ✅ **Progress tracking** and statistics
- ✅ **Bookmarking** and favorites

### **🏆 Advanced Features**
- ✅ **Test case validation** with custom inputs
- ✅ **Time and space complexity** analysis
- ✅ **Solution discussions** and comments
- ✅ **Progress analytics** and performance metrics
- ✅ **Company-wise questions** filtering
- ✅ **Mock interview** mode

## 🏗️ **Architecture**

### **Frontend** (React + TypeScript)
- Modern React 18 with hooks
- TypeScript for type safety
- Tailwind CSS for styling
- Monaco Editor for code editing
- Chart.js for analytics

### **Backend** (Node.js + Express)
- RESTful API design
- JWT authentication
- Code execution engine
- Question management system
- User progress tracking

### **Database** (MongoDB)
- Question bank storage
- User profiles and progress
- Solution submissions
- Performance analytics

## 📊 **Question Categories**

| Category | Count | Difficulty Distribution |
|----------|-------|------------------------|
| **Arrays** | 150+ | Easy: 50, Medium: 70, Hard: 30+ |
| **Strings** | 120+ | Easy: 40, Medium: 60, Hard: 20+ |
| **Linked Lists** | 80+ | Easy: 30, Medium: 35, Hard: 15+ |
| **Trees** | 100+ | Easy: 25, Medium: 50, Hard: 25+ |
| **Graphs** | 90+ | Easy: 20, Medium: 45, Hard: 25+ |
| **Dynamic Programming** | 110+ | Easy: 15, Medium: 60, Hard: 35+ |
| **Sorting & Searching** | 70+ | Easy: 25, Medium: 30, Hard: 15+ |
| **Hash Tables** | 60+ | Easy: 25, Medium: 25, Hard: 10+ |
| **Stacks & Queues** | 50+ | Easy: 20, Medium: 20, Hard: 10+ |
| **Heaps** | 40+ | Easy: 10, Medium: 20, Hard: 10+ |
| **Tries** | 30+ | Easy: 10, Medium: 15, Hard: 5+ |
| **Backtracking** | 50+ | Easy: 10, Medium: 25, Hard: 15+ |
| **Greedy** | 40+ | Easy: 15, Medium: 20, Hard: 5+ |
| **Math** | 60+ | Easy: 30, Medium: 20, Hard: 10+ |

**Total: 1000+ Questions**

## 🚀 **Quick Start**

### **Prerequisites**
- Node.js 18+
- MongoDB 5.0+
- Docker (optional)

### **Installation**

1. **Clone the repository**
   ```bash
   git clone https://github.com/naughtyXarunabh/dsa-practice-platform.git
   cd dsa-practice-platform
   ```

2. **Install dependencies**
   ```bash
   # Backend
   cd backend
   npm install
   
   # Frontend
   cd ../frontend
   npm install
   ```

3. **Setup environment**
   ```bash
   # Copy environment files
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env
   
   # Update database connection and API keys
   ```

4. **Start the application**
   ```bash
   # Using Docker (recommended)
   docker-compose up -d
   
   # Or manually
   # Terminal 1: Start MongoDB
   mongod
   
   # Terminal 2: Start backend
   cd backend && npm run dev
   
   # Terminal 3: Start frontend
   cd frontend && npm start
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - MongoDB: mongodb://localhost:27017

## 💻 **Usage**

### **For Students**
1. **Register/Login** to track your progress
2. **Choose a topic** from the dashboard
3. **Select difficulty** level
4. **Pick your language** (C, C++, Python, Java, etc.)
5. **Solve problems** with the built-in editor
6. **Test your solution** with provided test cases
7. **View explanations** and alternative solutions
8. **Track your progress** and performance

### **For Educators**
1. **Create custom problem sets**
2. **Monitor student progress**
3. **Add new questions** to the database
4. **Generate performance reports**

## 🎨 **Screenshots**

### **Dashboard**
- Clean, modern interface with progress tracking
- Topic-wise question distribution
- Performance analytics and streaks

### **Problem Solving Interface**
- Split-screen layout: problem description + code editor
- Multi-language support with syntax highlighting
- Real-time test case validation
- Hints and solution discussions

### **Progress Tracking**
- Detailed analytics and performance metrics
- Company-wise question tracking
- Difficulty progression charts
- Achievement badges and milestones

## 🔧 **API Endpoints**

### **Authentication**
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### **Questions**
- `GET /api/questions` - Get all questions (with filters)
- `GET /api/questions/:id` - Get specific question
- `GET /api/questions/category/:category` - Get questions by category
- `GET /api/questions/difficulty/:level` - Get questions by difficulty

### **Solutions**
- `POST /api/solutions/submit` - Submit solution
- `GET /api/solutions/user/:userId` - Get user solutions
- `POST /api/solutions/test` - Test solution with custom input

### **Progress**
- `GET /api/progress/:userId` - Get user progress
- `POST /api/progress/update` - Update progress
- `GET /api/analytics/:userId` - Get detailed analytics

## 🧪 **Testing**

```bash
# Run backend tests
cd backend && npm test

# Run frontend tests
cd frontend && npm test

# Run integration tests
npm run test:integration

# Run performance tests
npm run test:performance
```

## 🚀 **Deployment**

### **Docker Deployment**
```bash
# Build and deploy
docker-compose -f docker-compose.prod.yml up -d

# Scale services
docker-compose scale api=3 frontend=2
```

### **Cloud Deployment**
- **Frontend**: Vercel, Netlify, or AWS S3
- **Backend**: Heroku, AWS EC2, or Google Cloud Run
- **Database**: MongoDB Atlas or AWS DocumentDB

## 📈 **Performance**

- **Response Time**: < 200ms for API calls
- **Code Execution**: < 5 seconds for most solutions
- **Concurrent Users**: Supports 1000+ simultaneous users
- **Database**: Optimized queries with indexing
- **Caching**: Redis for frequently accessed data

## 🤝 **Contributing**

We welcome contributions! Here's how you can help:

### **Adding Questions**
1. Fork the repository
2. Add questions to `database/questions/`
3. Include test cases and solutions
4. Submit a pull request

### **Bug Reports**
1. Check existing issues
2. Create detailed bug report
3. Include steps to reproduce
4. Add screenshots if applicable

### **Feature Requests**
1. Discuss in GitHub Discussions
2. Create feature request issue
3. Provide detailed requirements
4. Consider implementation approach

## 📚 **Question Sources**

Our questions are curated from:
- ✅ **LeetCode** style problems
- ✅ **HackerRank** challenges
- ✅ **GeeksforGeeks** practice
- ✅ **Interview experiences** from top companies
- ✅ **Competitive programming** contests
- ✅ **Academic algorithms** courses

## 🏢 **Company-Wise Questions**

Track questions asked by specific companies:
- **FAANG**: Facebook, Apple, Amazon, Netflix, Google
- **Tech Giants**: Microsoft, Adobe, Uber, Airbnb
- **Startups**: Stripe, Dropbox, Slack, Zoom
- **Traditional**: IBM, Oracle, SAP, Accenture

## 📱 **Mobile Support**

- **Responsive design** works on all devices
- **Touch-friendly** interface for tablets
- **Offline mode** for practicing without internet
- **Progressive Web App** (PWA) support

## 🔒 **Security**

- **JWT authentication** for secure sessions
- **Input validation** and sanitization
- **Rate limiting** to prevent abuse
- **HTTPS** encryption in production
- **Code execution** in sandboxed environment

## 📊 **Analytics**

Track your learning journey:
- **Problems solved** by category and difficulty
- **Time spent** on different topics
- **Success rate** and improvement trends
- **Comparison** with peer performance
- **Weak areas** identification

## 🎓 **Learning Path**

Structured learning paths for different goals:
- **Beginner**: Start with arrays and strings
- **Interview Prep**: Focus on most asked questions
- **Competitive Programming**: Advanced algorithms
- **Specific Companies**: Targeted question sets

## 📄 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 **Acknowledgments**

- **Open source community** for inspiration
- **Algorithm textbooks** for problem ideas
- **Interview candidates** for feedback
- **Contributors** who help improve the platform

---

**Start your DSA journey today! Master algorithms, ace interviews, and build your programming skills with our comprehensive practice platform.** 🚀

## 📞 **Support**

- **Documentation**: [docs.dsapractice.com](https://docs.dsapractice.com)
- **Community**: [Discord Server](https://discord.gg/dsapractice)
- **Issues**: [GitHub Issues](https://github.com/naughtyXarunabh/dsa-practice-platform/issues)
- **Email**: support@dsapractice.com
