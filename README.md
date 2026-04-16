# Wordly Dictionary SPA

##  Project Overview
Wordly Dictionary SPA is a Single Page Application (SPA) built using HTML, CSS, and JavaScript.  
It allows users to search for English words and instantly view their meanings, pronunciations, examples, synonyms, and audio pronunciation without reloading the page.

The application uses a public API to fetch real-time dictionary data and dynamically updates the user interface.

---

## Features

-  Word search functionality
-  Displays definitions and meanings
-  Shows pronunciation (text and audio if available)
-  Audio playback for word pronunciation
-  Displays synonyms and example usage
-  Error handling for invalid or empty searches
-  Fully dynamic SPA (no page reloads)

---

## 🛠️ Technologies Used

- HTML5 – Page structure
- CSS3 – Styling and layout
- JavaScript (ES6) – Functionality and DOM manipulation
- Fetch API – External data handling
- Free Dictionary API – Word data source

---

## 🌐 API Used

This project uses the Free Dictionary API:


https://api.dictionaryapi.dev/


Example endpoint:

https://api.dictionaryapi.dev/api/v2/entries/en/hello


---

## Project Structure


project-folder/
│
├── index.html # Main application file
├── style.css # Styling (if separated)
├── script.js # JavaScript logic (if separated)
└── README.md # Project documentation


---

## ⚙️ How It Works

1. User enters a word in the search bar
2. The app sends a request to the Dictionary API
3. API returns word data (definitions, phonetics, etc.)
4. JavaScript processes the response
5. The DOM is updated dynamically with results
6. Audio plays if pronunciation is available

---

## ❗ Error Handling

The application handles:
- Empty input fields
- Words not found in the API
- Missing data (synonyms, examples, audio)

Appropriate messages are displayed to improve user experience.

---

## 📈 Future Improvements

- Add dark/light mode toggle
- Save favorite words locally
- Display multiple definitions clearly
- Improve UI with animations
- Add word history search feature

---

## 👨‍💻 Author 
Name: Sylvans Aoko
Github: //github.com/sylva-sG

Developed as part of a Single Page Application (SPA) learning project using JavaScript and APIs.

---

##  License

This project is for educational purposes.