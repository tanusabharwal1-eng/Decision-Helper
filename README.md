# Decision Helper 🤖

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

```text
Decision-Helper/
│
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
│
├── .gitignore
└── README.md
```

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

## 👩‍💻 Developer

**Tanu**

B.Tech Computer Science and Engineering

GitHub: [@tanusabharwal1-eng](https://github.com/tanusabharwal1-eng)

---

*Built with Java, Python, React, and AI.*
