# Decision Helper 🤖

### AI-Powered Decision Support System

Decision Helper is an AI-powered decision-support application designed to help users explore possibilities, compare alternatives, and make more informed personal and professional decisions.

It combines Artificial Intelligence, rule-based analysis, machine learning concepts, and full-stack software development in one application.

---

## 📸 Application Preview

*Screenshots of the application will be added here.*

| Dashboard | Create Decision |
|---|---|
| ![Dashboard](docs/screenshots/dashboard.png) | ![Create Decision](docs/screenshots/create-decision.png) |

| Explore Possibilities | Decision Flowchart |
|---|---|
| ![Possibilities](docs/screenshots/possibilities.png) | ![Flowchart](docs/screenshots/flowchart.png) |

| Decision History | Authentication |
|---|---|
| ![History](docs/screenshots/history.png) | ![Authentication](docs/screenshots/authentication.png) |

---

## ✨ Key Features

- **AI-Powered Possibilities:** Generate different possibilities based on a user's decision.
- **Explore Options:** Examine multiple alternatives with detailed descriptions.
- **Advantages and Disadvantages:** Understand the potential benefits and drawbacks of each option.
- **Risk Analysis:** Identify possible risks and requirements.
- **Decision Evaluation:** Compare alternatives using rule-based weighted criteria.
- **Interactive Flowcharts:** Visualize decision paths and relationships.
- **Decision History:** Access previously created decisions.
- **User Authentication:** Individual user accounts and authentication.
- **Local AI Integration:** Generate possibilities using a locally hosted language model.

---

## 🏗️ System Architecture

Decision Helper follows a multi-service architecture.

```text
             USER
               |
               v
        REACT FRONTEND
            (Vite)
               |
               v
        JAVA BACKEND
        (Spring Boot)
          /       \
         v         v
       MySQL    PYTHON AI
      Database   SERVICE
                (FastAPI)
                    |
                    v
                  Ollama
                    |
                    v
                 Qwen 2.5
                  1.5B
```

### Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React, JavaScript, Vite |
| UI Development | HTML, CSS |
| Backend | Java, Spring Boot |
| AI Service | Python, FastAPI |
| Language Model | Qwen 2.5 1.5B |
| AI Runtime | Ollama |
| Machine Learning | Scikit-learn |
| Data Processing | NumPy, Pandas, SciPy |
| Database | MySQL |
| Flowchart Visualization | React Flow |
| Version Control | Git, GitHub |

---

## 🔄 Development Journey

The project was developed through the following stages:

### 1. Planning and Architecture
- Identified the problem and defined project objectives.
- Designed the multi-service architecture.
- Separated the frontend, backend, and AI service.

### 2. Frontend Development
- Built the application interface using React and Vite.
- Developed authentication screens.
- Created the dashboard and decision creation workflow.
- Implemented the possibilities exploration interface.
- Developed interactive decision flowcharts.
- Added decision history functionality.

### 3. Backend Development
- Developed the backend using Java and Spring Boot.
- Organized application logic into controllers, services, repositories, models, and DTOs.
- Implemented authentication and decision-related APIs.
- Integrated MySQL using Spring Data JPA.

### 4. AI Integration
- Developed an independent Python service using FastAPI.
- Integrated Ollama for local AI processing.
- Connected the Qwen 2.5 1.5B model.
- Implemented AI-generated decision possibilities.
- Structured responses containing advantages, disadvantages, requirements, and risks.
- Included an experimental machine-learning classification component.

### 5. Database and Service Integration
- Designed user and decision data models.
- Connected the backend with MySQL.
- Integrated the React frontend with backend APIs.
- Connected the Java backend and Python AI service.
- Integrated the AI service with the local language model.

### 6. Version Control
- Managed source code using Git.
- Organized the project repository.
- Prepared project documentation using GitHub README.

---

## 📂 Project Structure

```text
Decision-Helper/
│
├── .github/
│   └── workflows/
│
├── backend-java/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/decisionhelper/
│   │   │   │   ├── config/
│   │   │   │   ├── controller/
│   │   │   │   ├── dto/
│   │   │   │   ├── exception/
│   │   │   │   ├── model/
│   │   │   │   ├── repository/
│   │   │   │   └── service/
│   │   │   │
│   │   │   └── resources/
│   │   │       ├── static/
│   │   │       ├── templates/
│   │   │       └── application.properties
│   │   │
│   │   └── test/
│   └── pom.xml
│
├── docs/
│   └── screenshots/
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── ml-service/
│   ├── main.py
│   └── requirements.txt
│
├── .gitignore
└── README.md
```

---

## 🧠 AI and Decision Analysis

Decision Helper combines multiple approaches:

- **Large Language Model Integration:** Uses Qwen 2.5 1.5B to generate possible decision scenarios.
- **Rule-Based Evaluation:** Uses weighted criteria to compare alternatives.
- **Machine Learning:** Includes an experimental classification component.

The application aims to make decision exploration more structured and understandable. AI-generated suggestions are not guaranteed predictions.

---

## 🎯 Project Objectives

- Combine AI and full-stack software engineering.
- Make complex decisions easier to explore.
- Present alternatives in a structured format.
- Help users consider potential risks and benefits.
- Demonstrate integration between Java and Python services.

---

## 🔮 Future Scope

- Deployment and cloud infrastructure integration.
- Improved machine-learning models.
- Advanced decision comparison.
- Enhanced visualization.
- Additional decision-analysis techniques.

---

## ⚠️ Disclaimer

Decision Helper is an educational decision-support application. AI-generated suggestions and analytical results are informational and should not be treated as guaranteed outcomes. Users remain responsible for their final decisions.

---

## 👩‍💻 Developer

**Tanu**

B.Tech Computer Science and Engineering

[GitHub Profile](https://github.com/tanusabharwal1-eng)

---

*Built with React, Java, Python, and Artificial Intelligence.*
