# Decision Helper 🤖

<<<<<<< HEAD
<<<<<<< HEAD
**An AI-powered decision-support application that helps users explore possibilities, compare options, and make more informed decisions.**

Decision Helper combines Artificial Intelligence, rule-based analysis, and structured decision evaluation to help users understand different outcomes before making a choice.

## ✨ Features

- **AI-Powered Possibilities:** Generate possible options from a user's decision using a locally hosted AI model.
- **Explore Options:** Review multiple possibilities with descriptions, advantages, disadvantages, requirements, and risks.
- **Decision Analysis:** Evaluate options using rule-based, weighted criteria.
- **Decision Flowchart:** Visualize decision paths and relationships between choices.
- **Decision History:** Access previously created decisions.
- **User Authentication:** Register and log in to the application.
- **Privacy-conscious Architecture:** Designed to associate decision records with individual users.
- **Local AI Integration:** Uses Ollama to run the Qwen model locally.

## 🛠️ Tech Stack

| Area | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, HTML, CSS |
| Backend | Java, Spring Boot |
| AI Service | Python, FastAPI |
| AI Model | Qwen 2.5 1.5B |
| Machine Learning | Scikit-learn, NumPy, Pandas, SciPy |
| Database | MySQL |
| Flowcharts | React Flow |
| Version Control | Git, GitHub |

## 🏗️ Project Architecture

The application follows a multi-service architecture.
=======
### AI-Powered Decision Support System
=======
**An AI-powered decision-support application that helps people explore possibilities, compare alternatives, and make more informed decisions.**
>>>>>>> 06ae0bbcfe98d49e1843bc1a15fbed6ec30d1956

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
>>>>>>> 253109e7cf82e52f8c21d920d3abc90d5a7a27b4

```text
Decision-Helper/
│
<<<<<<< HEAD
<<<<<<< HEAD
├── frontend/
│   └── React + Vite
│
├── backend-java/
│   └── Java + Spring Boot
│
├── ml-service/
│   └── Python + FastAPI
│
├── docs/
=======
├── .github/
│   └── workflows/
=======
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── hooks/
│       ├── App.jsx
│       ├── App.css
│       └── index.css
>>>>>>> 06ae0bbcfe98d49e1843bc1a15fbed6ec30d1956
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
<<<<<<< HEAD
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── ml-service/
│   ├── main.py
│   └── requirements.txt
>>>>>>> 253109e7cf82e52f8c21d920d3abc90d5a7a27b4
│
=======
>>>>>>> 06ae0bbcfe98d49e1843bc1a15fbed6ec30d1956
├── .gitignore
└── README.md
```

<<<<<<< HEAD
### How It Works

1. The user interacts with the React frontend.
2. The Java Spring Boot backend handles application operations and database interactions.
3. The Python FastAPI service handles AI-related requests.
4. Ollama runs the Qwen model locally to generate decision possibilities.
5. MySQL stores application data.

## ⚙️ Installation and Setup

### Prerequisites

Install the following:

- Node.js and npm
- Java JDK
- Maven
- Python
- MySQL
- Ollama
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/tanusabharwal1-eng/Decision-Helper.git
cd Decision-Helper
```

### 2. Configure the Database

Create a MySQL database:

```sql
CREATE DATABASE decision_helper;
```

Configure your database connection in:

`backend-java/src/main/resources/application.properties`

Set the database password through an environment variable named `DB_PASSWORD`. Do not hardcode credentials in the repository.

### 3. Start the Python AI Service

```bash
cd ml-service
pip install fastapi uvicorn requests scikit-learn numpy pandas scipy
python -m uvicorn main:app --reload --port 8000
```

### 4. Start the Local AI Model

Install Ollama and download the model:

```bash
ollama pull qwen2.5:1.5b
```

Ensure Ollama is running locally.

### 5. Start the Java Backend

Open another terminal:

```bash
cd backend-java
mvn spring-boot:run
```

### 6. Start the React Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local frontend URL displayed by Vite in your terminal.

## 🧠 AI and Decision Analysis

Decision Helper uses a combination of:

- Local Large Language Model (LLM) integration for generating possible decision scenarios.
- Rule-based evaluation for structured decision analysis.
- Weighted criteria to compare available options.
- An experimental machine-learning classification component.

**Note:** The experimental ML component is not validated for real-world decision accuracy. AI-generated suggestions are informational and should not be treated as guaranteed predictions.

## 🎯 Project Objective

The objective of Decision Helper is to make decision exploration more structured and accessible by combining software engineering, artificial intelligence, and analytical techniques in one application.

## 🔮 Future Scope

- Advanced decision prediction and evaluation.
- Improved machine-learning models trained on suitable datasets.
- More visualization and comparison tools.
- Enhanced personalization.
- Additional decision-analysis techniques.

## ⚠️ Disclaimer

Decision Helper is an educational and decision-support project. Its AI-generated suggestions and analytical outputs are not guarantees of future outcomes. Users remain responsible for their final decisions.
=======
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
>>>>>>> 253109e7cf82e52f8c21d920d3abc90d5a7a27b4

## 👩‍💻 Developer

**Tanu**


<<<<<<< HEAD
<<<<<<< HEAD
GitHub: [@tanusabharwal1-eng](https://github.com/tanusabharwal1-eng)

---

*Built with Java, Python, React, and AI.*
=======
[GitHub Profile](https://github.com/tanusabharwal1-eng)

---

*Built with React, Java, Python, and Artificial Intelligence.*
>>>>>>> 253109e7cf82e52f8c21d920d3abc90d5a7a27b4
=======
**Areas of Interest:** Artificial Intelligence, Machine Learning, Software Development

---

⭐ If you find this project interesting, consider giving the repository a star!
>>>>>>> 06ae0bbcfe98d49e1843bc1a15fbed6ec30d1956
