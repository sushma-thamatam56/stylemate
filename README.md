# StyleMate – Smart Wardrobe Manager

A web-based wardrobe management application built using **React.js and Vite** that helps users organize clothing, create outfit combinations, plan weekly outfits, and track clothing usage.

## Live Demo

Add your Vercel deployment URL here.

## GitHub Repository

[StyleMate – GitHub Repository](https://github.com/sushma-thamatam56/stylemate)

---

## About the Project

StyleMate is designed to make everyday outfit selection easier and wardrobe management more organized.

Users can digitally store their clothing items, create different outfit combinations, save favorite outfits, schedule outfits for the week, and track how frequently they wear their clothes.

The application provides a simple, responsive, and user-friendly interface.

## Features

### 1. User Authentication
- User registration and login.
- Session management.
- Protected application pages.

### 2. Dashboard
- Overview of wardrobe items.
- Saved outfit and favorite counts.
- Weekly outfit planning summary.
- Recently added clothing.
- Quick navigation to application modules.

### 3. My Wardrobe
- Add clothing items with images.
- Organize clothes into categories.
- Search and filter clothing items.
- Sort clothing items.
- Delete unwanted items.

**Categories:**
- Tops
- Bottoms
- Dresses
- Shoes
- Accessories

### 4. Outfit Creator
- Create outfit combinations.
- Combine tops and bottoms or select a dress.
- Add shoes and accessories.
- Preview outfit combinations.
- Save, edit, and delete outfits.
- Mark outfits as favorites.
- Generate outfit names based on clothing items.

### 5. Weekly Planner
- Plan outfits from Monday to Sunday.
- Assign saved outfits to specific days.
- View planned outfit names.
- Change or remove assigned outfits.

### 6. Wear Tracker
- Mark clothing items as worn.
- Track clothing usage history.
- View last-worn dates.
- Monitor clothing usage statistics.

### 7. Favorites
- View favorite outfit combinations.
- Remove outfits from favorites.

### 8. Settings
- Update profile information.
- Manage style preferences.
- Manage account options.
- Clear locally stored application data.

---

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic |
| React.js | Frontend development |
| React Router DOM | Navigation |
| Local Storage | Store application data |
| Session Storage | Manage login sessions |
| Vite | Development and build tool |
| Git & GitHub | Version control |
| Vercel | Deployment |

## Project Structure

```text
stylemate/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── MyWardrobe.jsx
│   │   ├── OutfitCreator.jsx
│   │   ├── WeeklyPlanner.jsx
│   │   ├── WearTracker.jsx
│   │   ├── Favorites.jsx
│   │   ├── Settings.jsx
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

*Note: Adjust the folder and file names above if your actual project structure differs.*

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- Visual Studio Code (recommended)

### Step 1: Clone the Repository

```bash
git clone https://github.com/sushma-thamatam56/stylemate.git
```

### Step 2: Navigate to the Project Folder

```bash
cd stylemate
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

### Step 5: Build for Production

```bash
npm run build
```

---

## Data Storage

StyleMate currently uses browser storage:

- **Local Storage:** Stores wardrobe items, outfits, weekly plans, favorites, profile information, and wear-tracking data.
- **Session Storage:** Maintains the login session.

Data is browser- and device-specific. It does not automatically synchronize across different devices.

## Design

The application uses a modern fashion-inspired color palette:

| Color | Hex Code |
|---|---|
| Burgundy | `#722F45` |
| Champagne | `#E8D5C4` |
| Ivory | `#FAF7F2` |
| Charcoal | `#393238` |
| Rose Gold | `#B58A68` |

Typography:
- Playfair Display – Headings
- DM Sans – Body text

## Deployment

The application is deployed using **Vercel** and connected to GitHub.

Every successful push to the connected GitHub branch can trigger an automatic Vercel deployment.

## Current Limitations

- Authentication is frontend-based and is not production-secure.
- Application data is stored locally in the browser.
- Data is not synchronized across devices.
- Outfit previews use uploaded clothing images; AI virtual try-on is not currently implemented.

## Future Enhancements

- Firebase Authentication.
- Cloud Firestore integration.
- AI-based outfit recommendations.
- Weather-based outfit suggestions.
- Color coordination recommendations.
- Virtual try-on functionality.
- Advanced wardrobe analytics.

## Author

**Sushma Thamatam**

GitHub: [sushma-thamatam56](https://github.com/sushma-thamatam56)

---

⭐ If you find this project interesting, feel free to explore the repository!
