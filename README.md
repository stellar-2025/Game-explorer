# 🎮 Game Explorer

A web-based gaming platform that allows users to explore free-to-play games, search for games, filter them by genre and save their favourite games.

## 🌐 Project Overview

Game Explorer uses the FreeToGame API to retrieve and display game information dynamically. Users can browse available games, search for specific titles, filter games by genre and manage their favourite games using browser LocalStorage.

## ✨ Features

- Browse free-to-play games.
- Fetch game information using the FreeToGame API.
- Search games by title.
- Filter games by genre.
- Add and remove favourite games.
- Save favourites using LocalStorage.
- Responsive gaming-themed user interface.
- Loading, empty and error messages.
- Separate Explore and Favourites pages.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Fetch API
- LocalStorage
- Git and GitHub
- Visual Studio Code
- Live Server

## 📸 Screenshots

### Homepage
![Homepage](screenshots/homepage.png)

### Game Collection
![Game Collection](screenshots/api-games.png)

### Search and Filter
![Search and Filter](screenshots/search-filter.png)

### Favourites
![Favourites](screenshots/favourites.png)

> Make sure these image filenames match the actual files in your screenshots folder.

## 📁 Project Structure

```text
Game-explorer/
│
├── css/
│   ├── style.css
│   └── responsive.css
│
├── docs/
│   └── MENTOR-CHECKIN.md
│
├── pages/
│   ├── explore.html
│   ├── favourites.html
│   └── about.html
│
├── scripts/
│   ├── api.js
│   ├── app.js
│   ├── storage.js
│   └── validation.js
│
├── screenshots/
│
├── index.html
├── README.md
├── TESTING.md
├── BUG-LOG.md
├── TODO.md
└── .gitignore
```

## 🚀 How to Run the Project

1. Clone the repository:

   ```bash
   git clone https://github.com/stellar-2025/Game-explorer.git
   ```

2. Open the project folder in Visual Studio Code.

3. Install the Live Server extension if it is not already installed.

4. Right-click `index.html`.

5. Select **Open with Live Server**.

6. Open the website in your browser.

## 🧪 Testing

The project was tested for:

- Homepage loading.
- API integration.
- Game search.
- Genre filtering.
- Adding and removing favourites.
- LocalStorage functionality.
- Loading and error messages.
- Empty search results.
- Navigation between pages.
- Mobile responsiveness.

See [TESTING.md](TESTING.md) for the test cases and actual results.

## 🔮 Future Improvements

- User registration and login.
- Advanced game sorting.
- Game ratings and reviews.
- Detailed game information pages.
- More gaming categories and recommendations.

## 🔗 Project Links

- **GitHub Repository:** https://github.com/stellar-2025/Game-explorer
- **Live Demo:** Add your GitHub Pages URL after deployment.

## 👨‍💻 Author

**Game Explorer – HackGeniX Final Project**

Developed as part of the HackGeniX Web Development Training Program.

## 📄 API Attribution

Game data is provided by [FreeToGame](https://www.freetogame.com/).
