# Decision Helper 🤖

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
>>>>>>> 253109e7cf82e52f8c21d920d3abc90d5a7a27b4

```text
Decision-Helper/
│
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
>>>>>>> 253109e7cf82e52f8c21d920d3abc90d5a7a27b4
│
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
>>>>>>> 253109e7cf82e52f8c21d920d3abc90d5a7a27b4

## 👩‍💻 Developer

**Tanu**

B.Tech Computer Science and Engineering

<<<<<<< HEAD
GitHub: [@tanusabharwal1-eng](https://github.com/tanusabharwal1-eng)

---

*Built with Java, Python, React, and AI.*
=======
[GitHub Profile](https://github.com/tanusabharwal1-eng)

---

*Built with React, Java, Python, and Artificial Intelligence.*
>>>>>>> 253109e7cf82e52f8c21d920d3abc90d5a7a27b4
