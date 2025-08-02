# 🧠 BuddhiBox - Unbox Your Intellect
**BuddhiBox** is a modern, beautifully animated quiz application built with **React** and styled using **Tailwind CSS**. It offers a smooth and interactive way for users to test their knowledge across various genres and review their results — all stored locally.

---

## ✨ Features

- 🎯 Select your quiz **genre** and **difficulty level**
- 🎨 Fully **responsive UI** with smooth built-in **animations**
- 🌙 **Dark mode toggle** with persistent state
- 🏆 Real-time **leaderboard** with local high score tracking
- 📖 Full **review** section for completed quizzes
- 🔁 Reset and try again anytime
- 🧹 Option to **clear leaderboard**

---

## 📸 Preview

<img width="443" height="646" alt="Screenshot 2025-08-02 154400" src="https://github.com/user-attachments/assets/9935b1c7-f6dc-4559-b74f-c49ed1cde5b2" />

---

## 🛠️ Tech Stack

- ⚛️ React (with TypeScript)
- 💨 Tailwind CSS
- 💾 LocalStorage for state persistence
- ✅ No external UI libraries or animation packages

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Saichandanyadav/BuddhiBox.git
cd buddhibox
````

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm run dev
```

Then open [https://buddhi-box.vercel.app/](https://buddhi-box.vercel.app/) in your browser.

---

## 📂 Project Directory Structure

```
src/
├── App.tsx
├── main.tsx
├── index.css
├── components/
│   ├── LandingPage.tsx
│   ├── ThemeToggle.tsx
├── pages/
│   ├── GenrePage.tsx
│   ├── HomePage.tsx
│   ├── QuestionPage.tsx
```

> Each file/component is styled individually using Tailwind classes. No external stylesheets or frameworks are used.

---

## 🌈 Customization

You can customize animations and themes by editing the `tailwind.config.js` file. Here's where additional `@keyframes` and `animation` classes are defined using Tailwind’s built-in extension support.

---

## 📜 License

This project is open-source and licensed under the **MIT License**. Feel free to use and enhance it as you like.

---

## 👤 Author

Made with 💡 and 💻 by [Sai Chandan Gundaboina](https://www.linkedin.com/in/saichandanyadav)
