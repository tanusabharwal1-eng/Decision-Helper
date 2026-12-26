# Decision Helper 🤖

**An AI-powered decision-support application that helps people explore possibilities, compare alternatives, and make more informed decisions.**

Decision Helper is a hybrid AI-powered application designed to simplify complex personal and professional decisions. It uses AI-generated possibilities, structured analysis, rule-based evaluation, and visual decision flowcharts to help users understand different paths before making a choice.

The goal is not to make decisions on behalf of users, but to help them think through their options with greater clarity.

---

## 📸 Application Screenshots

### Dashboard
![Dashboard](docs/screenshots/Dashboard.png)

### Create a Decision
![Create Decision](docs/screenshots/create-decision.png)

### AI-Generated Possibilities
![AI-Generated Possibilities](docs/screenshots/possibilities.png)

### Decision Flowchart
![Decision Flowchart](docs/screenshots/flowchart.png)

### Decision History
![Decision History](docs/screenshots/history.png)

### User Authentication
![User Authentication](docs/screenshots/authentication.png)

---

## ✨ Key Features

- **AI-Powered Possibilities:** Generates different possibilities based on a user's decision and description.
- **Decision Exploration:** Helps users explore multiple personal and professional paths.
- **Structured Decision Analysis:** Uses rule-based and weighted criteria to support comparison.
- **Visual Decision Flowcharts:** Represents decision paths through interactive flowcharts.
- **Decision History:** Keeps a record of previous decisions.
- **User Authentication:** Provides individual user accounts.
- **Hybrid Architecture:** Combines Java backend services with a Python-based AI service.
- **Privacy-Oriented Design:** Uses user-specific records and authentication mechanisms.

---

## 🧠 AI Implementation

Decision Helper combines different approaches to provide decision support.

### 1. Local Generative AI

Uses **Qwen 2.5 1.5B** through Ollama to generate possible alternatives from user-provided decision descriptions.

The AI response can include:
- Understanding of the decision
- Possible alternatives
- Advantages and disadvantages
- Requirements and risks
- Additional considerations
- Questions users should consider

### 2. Rule-Based Decision Analysis

Uses weighted criteria and structured evaluation to support comparisons between alternatives.

### 3. Experimental Machine Learning

Includes a Random Forest demonstration classifier using synthetic data.

**Important:** The experimental classifier is not validated for real-world decision prediction. AI-generated suggestions and analytical results are informational and should not be treated as guaranteed outcomes.

---

## 🏗️ System Architecture

The application follows a multi-service architecture.

| Layer | Technology | Responsibility |
|---|---|---|
| Frontend | React, Vite, JavaScript | User interface and interactions |
| Main Backend | Java, Spring Boot | Application logic and API handling |
| AI Service | Python, FastAPI | AI processing and model integration |
| Generative AI | Qwen 2.5 1.5B, Ollama | Possibility generation |
| Machine Learning | Scikit-learn | Experimental classification |
| Data Processing | NumPy, Pandas, SciPy | Data processing and analysis |
| Database | MySQL | Persistent application data |
| Visualization | React Flow | Interactive decision flowcharts |

---

## 🔄 Development Journey

Decision Helper was developed through several stages:

1. **Problem Identification:** Identified the difficulty people face when evaluating multiple choices and uncertain outcomes.
2. **Concept Development:** Started with the idea of a Decision Simulator and refined it into Decision Helper.
3. **Requirement Planning:** Defined personal and professional decision scenarios and the core application requirements.
4. **Frontend Development:** Built the interface using React and Vite.
5. **Backend Development:** Implemented application services and APIs using Java and Spring Boot.
6. **AI Integration:** Developed a Python FastAPI service and integrated local generative AI through Ollama.
7. **Decision Analysis:** Added structured, rule-based evaluation and an experimental ML component.
8. **Visualization:** Implemented interactive decision flowcharts.
9. **Data Management:** Integrated MySQL and user-specific authentication.
10. **Final Integration:** Connected the application components and refined the overall user experience.

---

## 📂 Project Structure

```text
Decision-Helper/
│
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── hooks/
│       ├── App.jsx
│       ├── App.css
│       └── index.css
│
├── backend-java/
│   └── src/main/
│       ├── java/com/decisionhelper/
│       │   ├── controller/
│       │   ├── service/
│       │   ├── repository/
│       │   ├── model/
│       │   ├── dto/
│       │   ├── exception/
│       │   └── config/
│       └── resources/
│
├── ml-service/
│   └── main.py
│
├── docs/
│   └── screenshots/
│
├── .gitignore
└── README.md
```

---

## 🎯 Project Objectives

- Make complex decisions easier to understand.
- Encourage users to explore alternatives before choosing.
- Combine generative AI with structured decision analysis.
- Present possibilities in an understandable visual format.
- Provide a practical example of integrating Java, Python, AI, and machine learning in one application.

---

## 🚀 Future Scope

Potential future improvements include:

- Advanced decision simulation and scenario comparison.
- More sophisticated probabilistic analysis.
- Personalized recommendations based on user preferences.
- Improved decision visualization.
- Additional AI models and evaluation techniques.
- Cloud deployment and scalability improvements.

---

## ⚠️ Disclaimer

Decision Helper is an informational decision-support tool. Its AI-generated possibilities and analytical outputs may be incomplete or inaccurate. They are not professional, financial, legal, or medical advice. Users remain responsible for evaluating alternatives and making their own decisions.

---

## 👩‍💻 Developer

**Tanu**


**Areas of Interest:** Artificial Intelligence, Machine Learning, Software Development

---

⭐ If you find this project interesting, consider giving the repository a star!
