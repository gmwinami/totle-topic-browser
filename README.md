# TOTLE Topic Browser

**TOTLE Frontend Developer Intern - Round 1 Coding Challenge**

A React-based topic search and browsing interface for the TOTLE Catalogue Management System.

---

## 🔗 Links

- **GitHub Repository**: [https://github.com/gmwinami/totle-topic-browser.git](https://github.com/gmwinami/totle-topic-browser.git)
- **Video Explanation**: [code-explanation.mp4](./video/code-explanation.mp4)

---

## 📋 Problem Statement

Create a React component that displays a list of topics and allows filtering by a search input. This simulates TOTLE's topic browsing UI for the Catalogue Management System.

---

## ✅ Requirements Met

- ✓ **Component**: TopicSearch with search input and topic cards
- ✓ **Filtering**: Case-insensitive real-time search by topic name
- ✓ **No Results**: Displays "No topics found" message
- ✓ **Data**: In-memory array with 7 topics
- ✓ **UI**: Clean, modern design with separate CSS file
- ✓ **Error Handling**: Graceful handling of empty input and whitespace
- ✓ **Documentation**: Complete README and video explanation

---

## 🚀 Features

- **Real-time Search**: Filter topics as you type
- **Case-Insensitive**: Search works regardless of letter casing
- **Visual Feedback**: Result count and hover effects
- **Responsive Design**: Works on desktop and mobile
- **Clean UI**: Modern card-based interface with icons
- **Error States**: Handles edge cases gracefully

---

## 🛠️ Tech Stack

- **React** (v18.x) - UI Framework
- **Lucide React** - Icon library
- **CSS3** - Styling
- **JavaScript ES6+** - Logic

---

## 📁 Project Structure

totle-topic-browser/
├── src/
│ ├── components/
│ │ ├── TopicSearch.js # Main component
│ │ └── TopicSearch.css # Component styles
│ ├── App.js # Root component
│ ├── App.css # Global styles
│ └── index.js # Entry point
├── video/
│ └── code-explanation.mp4 # Video walkthrough
├── README.md # This file
└── package.json # Dependencies

---

## 🔧 Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Step-by-Step Setup

1. **Clone the repository**

```bash
   git clone https://github.com/gmwinami/totle-topic-browser.git
   cd totle-topic-browser
```

2. **Install dependencies**

```bash
   npm install
```

3. **Start the development server**

```bash
   npm start
```

4. **Open in browser**
   - Navigate to `http://localhost:3000`

---

## 🎯 Usage Examples

### Test Cases

1. **Search "thermo"**

   - ✅ Shows: "Thermodynamics" and "Thermochemistry"

2. **Search "physics"**

   - ✅ Shows: All Physics topics (searches by name, not category)

3. **Search "xyz"**

   - ✅ Shows: "No topics found" message

4. **Empty input**

   - ✅ Shows: All 7 topics

5. **Search with spaces " calc "**
   - ✅ Trims whitespace and shows "Calculus"

---

## 💻 Code Explanation

### Component Structure

#### State Management

```javascript
const [searchTerm, setSearchTerm] = useState("");
const [error, setError] = useState("");
```

Single state variables tracks the search input value and validation messages.

#### Data Source

```javascript
const topics = [
  { id: 1, name: "Thermodynamics", category: "Physics" },
  // ... 7 topics total
];
```

In-memory array of topic objects with id, name, and category.

#### Filtering Logic

```javascript
const filteredTopics = topics.filter((topic) =>
  topic.name.toLowerCase().includes(searchTerm.toLowerCase().trim())
);
```

- **Case-insensitive**: Uses `.toLowerCase()` on both search term and topic name
- **Whitespace handling**: `.trim()` removes leading/trailing spaces
- **Real-time**: Recalculates on every render when searchTerm changes

#### Event Handler

```javascript
const handleSearchChange = (e) => {
  setSearchTerm(e.target.value);
};
```

Updates state on every keystroke, triggering re-render.

#### Conditional Rendering

```javascript
{filteredTopics.length > 0 ? (
  // Render topic cards
) : (
  // Render "No topics found" message
)}
```

---

## 🎨 Design Decisions

### UI/UX Choices

- **Card-based layout**: Easy to scan and visually appealing
- **Icon integration**: BookOpen for topics, Tag for categories, Search for input
- **Hover effects**: Subtle animation on cards for interactivity
- **Color palette**: Professional blue/gray scheme
- **Responsive**: Mobile-friendly with media queries

### Technical Choices

- **Separate CSS file**: Better maintainability and organization
- **Component modularity**: Easy to integrate into larger applications
- **No external state management**: Keeps it simple for this use case
- **Lucide React**: Lightweight, modern icon library

---

## 🧪 Testing

### Manual Test Scenarios

| Test Case      | Input      | Expected Output   |
| -------------- | ---------- | ----------------- |
| Valid search   | "thermo"   | 2 matching topics |
| Case variation | "CALCULUS" | 1 matching topic  |
| No match       | "xyz"      | "No topics found" |
| Empty input    | ""         | All 7 topics      |
| Whitespace     | " cell "   | "Cell Biology"    |
| Special chars  | "123"      | "No topics found" |

---

## 🎥 Video Walkthrough

A 2-minute video explanation is available in the `/video` folder

**Topics Covered:**

- Project overview and features
- Code structure walkthrough
- Key implementation details
- Demo of search functionality
- Error handling demonstration

---

## 📦 Build & Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Netlify (Optional)

```bash
npm install -g netlify-cli
netlify deploy --prod
```

---

## 👨‍💻 Author

**[Your Name]**

- GitHub: [https://github.com/gmwinami](https://github.com/gmwinami)
- Email: [gideonmwimano@gmail.com](gideonmwimano@gmail.com)
- LinkedIn: [https://linkedin.com/in/gideonmwinami/](https://linkedin.com/in/gideonmwinami/)

---

## 📄 License

This project is part of the TOTLE Frontend Developer Intern coding challenge.

---

**Submission Date**: 15/11/2025
**Position**: Frontend Developer Intern - TOTLE
**Round**: Coding Challenge
