



import { useState } from "react";
import "./App.css";

const slides = [
  {
    type: "cover",
    label: "A YEAR TO REMEMBER · 2026",
    title: "The Year I Became a Developer.",
    description:
      "A journey of learning, building, exploring new possibilities and believing in myself.",
    icon: "✳",
    footer: "MY CRIO JOURNEY · 2026",
  },
  {
    label: "CHAPTER 01 · 2026",
    title: "My CRIO Learning Journey",
    tag: "THE BEGINNING",
    description:
      "From learning web development fundamentals to exploring React and full-stack development, every new concept became another step forward.",
    icon: "📚",
    footer: "Every expert was once a beginner.",
  },
  {
    label: "CHAPTER 02 · OCTOBER 2026",
    title: "Expense Tracker",
    tag: "BUILDING WITH REACT",
    description:
      "Built an expense tracking application with add, edit and delete features, wallet balance updates, charts and local storage.",
    icon: "📊",
    footer: "Turning concepts into a working application.",
  },
  {
    label: "CHAPTER 03 · NOVEMBER 2026",
    title: "Medify",
    tag: "A STEP FORWARD",
    description:
      "Created a medical appointment booking application with hospital search, location-based results, available slots and booking management.",
    icon: "🏥",
    footer: "Learning to build useful experiences.",
  },
  {
    label: "CHAPTER 04 · NOVEMBER 2026",
    title: "Chatbot AI",
    tag: "EXPLORING NEW IDEAS",
    description:
      "Developed an interactive chatbot application with chat history, saved conversations, feedback and theme features.",
    icon: "🤖",
    footer: "A new project. A new learning experience.",
  },
  {
    label: "CHAPTER 05 · DECEMBER 2026",
    title: "My Portfolio Goes Live!",
    tag: "A PROUD MOMENT",
    description:
      "Successfully built and deployed my personal portfolio using Vercel, showcasing the projects I completed with CRIO.",
    icon: "🚀",
    footer: "From learning to sharing my work with the world.",
  },
  
{
  type: "closing",
  label: "THE END OF ONE CHAPTER",
  title: "Thank You, 2026!",
  description:
    "For every lesson, every challenge, every project and every little achievement.",
  icon: "🌱",
  footer:
    "New dreams to chase, new goals to achieve, and new milestones to celebrate.",
},

];

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const current = slides[currentSlide];

  function handleNext() {
    if (currentSlide === slides.length - 1) {
      setCurrentSlide(0);
    } else {
      setCurrentSlide(currentSlide + 1);
    }
  }

  function handlePrevious() {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  }

  return (
    <div className="app">
      <header className="top-bar">
        <span>MY YEAR · MY STORY</span>
        <span>2026 ✳</span>
      </header>

      <main
        className={`slide-card ${
          current.type === "cover"
            ? "cover"
            : current.type === "closing"
            ? "closing"
            : currentSlide % 2 === 0
            ? "teal"
            : ""
        }`}
      >
        <section className="slide-content" key={currentSlide}>
          <div>
            <p className="eyebrow">{current.label}</p>

            <h1>{current.title}</h1>

            {current.tag && (
              <span className="tag">{current.tag}</span>
            )}

            <p className="description">{current.description}</p>
          </div>

          <div className="art">
            <div className="orb">{current.icon}</div>
            <span className="sparkle">✦</span>
          </div>

          {current.type === "closing" && (
  <h2 className="closing-heading">
    The Journey Continues...
  </h2>
)}

{current.footer && (
  <p className="slide-footer">{current.footer}</p>
)}
        </section>
      </main>

      <footer className="navigation">
        <button
          className="previous"
          onClick={handlePrevious}
          disabled={currentSlide === 0}
        >
          ← Back
        </button>

        <div className="progress">
          <div className="dots">
            {slides.map((slide, index) => (
              <button
                key={index}
                className={`dot ${
                  currentSlide === index ? "active" : ""
                }`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <span>
            {String(currentSlide + 1).padStart(2, "0")} /{" "}
            {String(slides.length).padStart(2, "0")}
          </span>
        </div>

        <button className="next" onClick={handleNext}>
          {currentSlide === slides.length - 1
            ? "↻ Replay"
            : "Next →"}
        </button>
      </footer>

      <p className="hint">
        Use the arrows to travel through your story ✨
      </p>
    </div>
  );
}

export default App;
