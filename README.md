# 📝 Local Blog App

A clean and responsive **Blog Application** built with HTML, CSS, Bootstrap 5, and JavaScript. Create, read, and delete blog posts — all stored locally in your browser using **localStorage**.

---

## 🌐 Live Demo

👉 [View Live](https://deepakduda492-hash.github.io/Blog_App/index.html)

---

## ✨ Features

- 📝 Create blog posts with a **Title** and **Content**
- 📖 View all saved posts instantly
- 🗑️ Delete any post with one click
- 💾 Data stored in **localStorage** — persists after browser refresh
- 🔢 Live post counter badge
- ✅ Input validation — alerts if fields are empty
- ⏱️ Each post shows its **creation date & time**
- 📱 Fully responsive using **Bootstrap 5**

---

## 🧠 JavaScript Concepts Used

| Concept | Where Used |
|---------|-----------|
| `localStorage.getItem/setItem` | Saving and loading posts |
| `JSON.parse / JSON.stringify` | Converting data to/from storage |
| `Date.toLocaleString()` | Displaying post creation time |
| `addEventListener` | Form submit and delete button clicks |
| DOM Manipulation | Rendering post cards dynamically |
| `Array.filter()` | Removing deleted post from array |
| XSS Protection (`escapeHtml`) | Safely displaying user input |
| `Date.now()` | Generating unique post IDs |

---

## 📁 Project Structure

```
Blog_App/
│
├── index.html    # App structure and layout
├── style.css     # Custom styling and hero section
├── script.js     # Blog logic and localStorage operations
└── README.md     # Project documentation
```

---

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5 | Page structure and form |
| CSS3 | Custom gradients and card styling |
| Bootstrap 5 | Responsive layout and components |
| JavaScript (ES6) | CRUD logic and localStorage |

---

## 💾 How localStorage Works Here

```
Save Post   → JSON.stringify(posts) → localStorage.setItem()
Load Posts  → localStorage.getItem() → JSON.parse()
Delete Post → filter out by ID → localStorage.setItem()
```

All data stays in your browser — no server or database needed!

---

## 🚀 Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/deepakduda492-hash/Blog_App.git
   ```
2. Navigate to the folder:
   ```bash
   cd Blog_App
   ```
3. Open `index.html` in your browser — works instantly!

---

## 📸 Screenshot

> _Add a screenshot after uploading_

---

## 👨‍💻 Author

**Deepak**
- GitHub: [@deepakduda492-hash](https://github.com/deepakduda492-hash)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
