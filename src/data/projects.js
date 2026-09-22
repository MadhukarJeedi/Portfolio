// Project data for the portfolio
export const projects = [
  // ── PROJECT 1: Multi-Agent AI Travel Planner ─────────────────────────────
  {
    id: 1,
    title: "Multi-Agent AI Travel Planner",
    tagline: "LangGraph multi-agent itinerary generation",
    category: "Generative AI",
    image: "/images/projects/travel_planner.png",
    tags: ["Multi-Agent Systems", "LLM", "FastAPI", "Streamlit"],
    accentColor: "purple",
    accentHex: "#8b5cf6",
    accentBg: "rgba(139, 92, 246, 0.08)",
    accentBorder: "rgba(139, 92, 246, 0.3)",
    featured: true,
    description:
      "An LLM-powered travel planning application that generates personalized travel itineraries using a multi-agent workflow (LangGraph + LangChain) and real-time data from five external APIs.",
    problem:
      "Travel planning requires aggregating information from many fragmented sources — weather forecasts, place discovery, route planning, railway schedules, and destination imagery — which is time-consuming and error-prone. Natural language travel queries are difficult to translate into structured, actionable itineraries without intelligent orchestration.",
    solution:
      "Designed and built a full-stack multi-agent AI system using LangGraph and LangChain. A Groq-hosted LLM acts as the central reasoning engine, interpreting natural-language travel requests and coordinating a multi-agent workflow that calls five specialized external APIs to retrieve real-time data and synthesize personalized, structured itineraries. The FastAPI backend exposes a REST endpoint for agent invocation, and the Streamlit frontend provides an interactive user experience.",
    liveUrl: "https://travel-planner-agent-madhu.streamlit.app/",
    githubUrl: "https://github.com/MadhukarJeedi/Travel-Planner-Agent",
    platform: "Streamlit Cloud + Render",
    metric: null,
    architecture: [
      { step: "User Query", desc: "Natural language travel request via Streamlit UI" },
      { step: "Streamlit Frontend", desc: "Interactive input and formatted itinerary rendering" },
      { step: "FastAPI Backend", desc: "REST API endpoint for agent invocation and orchestration" },
      { step: "LangGraph Multi-Agent Workflow", desc: "Agent graph coordinating intent parsing and planning steps" },
      { step: "Groq LLM", desc: "Core reasoning engine — understands preferences and generates itinerary" },
      { step: "External API Layer", desc: "Weather · Places · Routing · Railway · Travel Images" },
      { step: "Personalized Itinerary", desc: "Structured travel plan assembled from live real-time data" },
    ],
    externalApis: [
      { name: "Weather API", desc: "Real-time weather conditions for destinations" },
      { name: "Geoapify", desc: "Location and place discovery (POIs)" },
      { name: "OpenRouteService", desc: "Route planning and distance information" },
      { name: "RapidAPI", desc: "Railway and train information" },
      { name: "Pexels API", desc: "Travel-related destination imagery" },
    ],
    techStack: [
      "Python", "LangChain", "LangGraph", "LLM", "Groq",
      "Agentic AI", "Multi-Agent Systems", "Prompt Engineering",
      "FastAPI", "REST API", "Streamlit",
      "Geoapify", "OpenRouteService", "RapidAPI", "Pexels API",
      "Environment Config", "Model Deployment",
    ],
    approach: [
      "Designed a multi-agent workflow using LangGraph to coordinate specialized agents for intent parsing, API orchestration, and itinerary synthesis",
      "Integrated a Groq-hosted LLM as the core reasoning engine to understand diverse natural-language travel queries and user preferences",
      "Built a FastAPI backend with a documented REST API endpoint to handle agent invocation and manage all API orchestration server-side",
      "Integrated five external data pipelines: Weather API (weather), Geoapify (places), OpenRouteService (routing), RapidAPI (railway), and Pexels API (images)",
      "Applied structured prompt engineering to reliably extract travel parameters and produce consistent, structured itinerary outputs from the LLM",
      "Built an interactive Streamlit frontend that communicates with the FastAPI backend and renders rich, formatted itinerary responses",
      "Managed all API keys and secrets via environment variables — no credentials exposed in the codebase",
      "Deployed Streamlit frontend on Streamlit Cloud and FastAPI backend on Render for full public accessibility",
    ],
    deployment:
      "Full-stack deployment: Streamlit frontend on Streamlit Community Cloud, FastAPI backend on Render. All API keys and secrets are managed via environment variables — no credentials exposed in the codebase. Publicly accessible.",
    learnings: [
      "Building production multi-agent LLM pipelines with LangGraph and LangChain",
      "Orchestrating five external APIs within a single agentic AI workflow",
      "FastAPI + Streamlit full-stack architecture patterns for AI applications",
      "Structured prompt engineering for reliable and consistent LLM output",
      "Environment-based secret management in deployed AI applications",
    ],
    ctaLabel: "Launch Travel Planner",
  },

  // ── PROJECT 2: AI Job Recommendation System ──────────────────────────────
  {
    id: 2,
    title: "AI Job Recommendation System",
    tagline: "NLP content-based job matching engine",
    category: "NLP",
    image: "/images/projects/job_recommendation.png",
    tags: ["Recommendation System", "NLP", "TF-IDF", "Streamlit"],
    accentColor: "blue",
    accentHex: "#3b82f6",
    accentBg: "rgba(59, 130, 246, 0.08)",
    accentBorder: "rgba(59, 130, 246, 0.25)",
    description:
      "A content-based NLP recommendation system that analyzes job descriptions and user skills/preferences using TF-IDF and cosine similarity to recommend the most relevant job opportunities.",
    problem:
      "Job seekers struggle to find relevant opportunities among thousands of listings that genuinely match their specific skills and background. Manual keyword searching is time-consuming, inconsistent, and frequently misses best-fit roles due to vocabulary mismatch between resumes and job descriptions.",
    solution:
      "Built a content-based filtering system using TF-IDF vectorization and cosine similarity to represent both job listings and user skill profiles as numerical feature vectors, enabling similarity-based job matching. The complete NLP pipeline — from text preprocessing to ranked recommendation output — is exposed as an interactive Streamlit web application deployed publicly on Streamlit Cloud.",
    liveUrl: "https://job-recommendation-system-madhu.streamlit.app/",
    githubUrl: "https://github.com/MadhukarJeedi/job-recommendation-system",
    platform: "Streamlit Cloud",
    metric: null,
    architecture: [
      { step: "User Skill Input", desc: "Free-text description of skills and preferences" },
      { step: "Text Preprocessing", desc: "Tokenization, stopword removal, normalization" },
      { step: "TF-IDF Vectorization", desc: "Represent user profile and job descriptions as numerical vectors" },
      { step: "Cosine Similarity", desc: "Compute similarity scores between user vector and all job vectors" },
      { step: "Ranked Recommendations", desc: "Return top-matched job listings sorted by relevance score" },
      { step: "Streamlit Interface", desc: "Interactive UI for exploring and filtering recommendations" },
    ],
    techStack: [
      "Python", "NLP", "TF-IDF", "Cosine Similarity",
      "Content-Based Recommendation", "Scikit-learn",
      "Pandas", "NumPy", "Text Preprocessing",
      "Streamlit", "Model Deployment",
    ],
    approach: [
      "Preprocessed job descriptions and user skill inputs through a full NLP pipeline: tokenization, stopword removal, and text normalization",
      "Applied TF-IDF vectorization to represent both user profiles and job descriptions as high-dimensional numerical feature matrices",
      "Computed cosine similarity scores between the user profile vector and all job description vectors to quantify relevance",
      "Ranked job listings by descending similarity score to surface the best-matched opportunities at the top",
      "Packaged the complete NLP recommendation pipeline into an interactive Streamlit application for real-time user interaction",
      "Deployed the application as a publicly accessible web app on Streamlit Community Cloud",
    ],
    deployment:
      "Deployed on Streamlit Community Cloud as a publicly accessible web application. The app loads the pre-fitted TF-IDF vectorizer and computes similarity-based recommendations in real-time.",
    learnings: [
      "Practical application of TF-IDF for content-based NLP recommendation",
      "How cosine similarity enables effective text matching without collaborative data",
      "Building and deploying interactive NLP applications with Streamlit",
      "Text preprocessing nuances that directly impact recommendation relevance and quality",
    ],
    ctaLabel: "Try Job Recommender",
  },

  // ── PROJECT 3: AgroSense – Smart Irrigation Need Predictor ───────────────
  {
    id: 3,
    title: "AgroSense – Smart Irrigation Need Predictor",
    tagline: "End-to-end ML pipeline for agricultural decision support",
    category: "Machine Learning",
    image: "/images/projects/smart_irrigation.png",
    tags: ["Multiclass Classification", "SMOTE", "FastAPI", "Render"],
    accentColor: "emerald",
    accentHex: "#10b981",
    accentBg: "rgba(16, 185, 129, 0.08)",
    accentBorder: "rgba(16, 185, 129, 0.25)",
    description:
      "A machine learning application that predicts irrigation requirements (Low / Medium / High) based on soil, weather, and crop-growth conditions, deployed as a live FastAPI web application.",
    problem:
      "Farmers often over-irrigate or under-irrigate crops due to the absence of data-driven decision support, resulting in resource waste, higher costs, and reduced crop yield. The challenge was to build a reliable multiclass classification model that accurately predicts irrigation need levels using environmental and soil features — while handling real-world class imbalance in the training data.",
    solution:
      "Built a complete end-to-end ML pipeline from raw data to deployed inference application. Applied data preprocessing, handled class imbalance using SMOTE, and compared multiple ML models (XGBoost, Random Forest) to identify the best performer. Achieved approximately 90% test accuracy. Deployed the trained model as a FastAPI REST API with a Jinja2 web interface, providing a live, publicly accessible agricultural decision support tool.",
    liveUrl: "https://smart-irrigation-need-predictor.onrender.com",
    githubUrl: "https://github.com/MadhukarJeedi/Smart-Irrigation-Need-Predictor",
    platform: "Render",
    metric: { label: "Test Accuracy", value: "~90%" },
    architecture: [
      { step: "Input Features", desc: "Soil moisture, temperature, wind speed, rainfall, crop growth stage" },
      { step: "Data Preprocessing", desc: "Cleaning, missing value handling, feature normalization" },
      { step: "Class Balancing (SMOTE)", desc: "Synthetic oversampling to address class imbalance" },
      { step: "Model Training", desc: "XGBoost & Random Forest — compared and selected best performer" },
      { step: "Model Evaluation", desc: "~90% test accuracy on held-out evaluation set" },
      { step: "FastAPI REST Endpoint", desc: "Serves model predictions via REST API" },
      { step: "Jinja2 Web Interface", desc: "User-facing web UI for irrigation need predictions" },
      { step: "Render Deployment", desc: "Live application deployed publicly on Render" },
    ],
    techStack: [
      "Python", "Pandas", "NumPy", "Scikit-learn",
      "XGBoost", "Random Forest", "SMOTE",
      "Machine Learning", "Multiclass Classification",
      "FastAPI", "Jinja2", "REST API",
      "Model Deployment", "Render",
    ],
    approach: [
      "Performed data preprocessing and EDA on soil, weather, and crop-growth datasets to understand feature distributions and correlations",
      "Applied SMOTE (Synthetic Minority Oversampling Technique) to address class imbalance and improve model generalization across all prediction classes (Low / Medium / High)",
      "Trained and compared multiple ML models including XGBoost and Random Forest for multiclass irrigation need prediction",
      "Validated model performance using held-out test sets, achieving approximately 90% classification accuracy",
      "Built a FastAPI REST API to serve the trained model as a prediction endpoint with structured request/response handling",
      "Developed a Jinja2-templated web interface for direct user interaction with the prediction system",
      "Deployed the complete application (ML model + API + web UI) on Render as a live, publicly accessible tool",
    ],
    deployment:
      "Deployed on Render as a full-stack web application. The FastAPI REST API serves the trained model as a live inference endpoint, with a Jinja2-templated web interface for user interaction. The complete ML pipeline (preprocessing → prediction → output) is integrated into the deployed application.",
    learnings: [
      "Applying SMOTE for class imbalance in real-world agricultural ML data",
      "Comparing and selecting between XGBoost and Random Forest for multiclass classification",
      "Building and deploying a FastAPI ML inference API from scratch",
      "End-to-end ML workflow: from raw data preprocessing to production deployment on Render",
    ],
    ctaLabel: "Launch Live Project",
  },
];
