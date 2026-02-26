from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import ContactMessage
from .serializers import ContactMessageSerializer


PORTFOLIO_DATA = {
    "personal": {
        "name": "Huzaifa Inam",
        "title": "AI Full-Stack Developer",
        "location": "Islamabad, Pakistan",
        "email": "huzaifainam57@gmail.com",
        "phone": "0335 5765124",
        "linkedin": "https://linkedin.com/in/huzaifa-inam",
        "github": "https://github.com/huzaifainam",
        "summary": "AI-Developer with hands-on experience in building intelligent web applications using Django and React. Strong background in deep learning, cybersecurity, and phishing detection systems, with practical exposure to deploying scalable, secure AI-driven solutions in production environments."
    },
    "experience": [
        {
            "id": 1,
            "role": "AI Full-Stack Developer",
            "company": "Intellusion",
            "location": "Remote",
            "duration": "Jul 2025 — Present",
            "description": [
                "Built full-stack AI web applications integrating Django backend and React frontend.",
                "Developed and documented RESTful APIs for dynamic AI features.",
                "Implemented CORS headers, WebSocket communication, and API authentication.",
                "Handled data annotations and dataset preprocessing for machine learning pipelines.",
                "Managed PostgreSQL and SQLite3 databases for production and development.",
                "Deployed applications using Gunicorn and Nginx with proper environment configuration."
            ]
        },
        {
            "id": 2,
            "role": "AI Android App Developer",
            "company": "Graphicalli",
            "location": "Rawalpindi",
            "duration": "Sep 2024 — Apr 2025",
            "description": [
                "Built AI-powered Android apps using Kotlin with ML features.",
                "Integrated REST APIs and Firebase for dynamic backends.",
                "Delivered fast, user-friendly apps with clean UI/UX.",
                "Collaborated on secure, scalable app architectures."
            ]
        },
        {
            "id": 3,
            "role": "Final Year Project Lead",
            "company": "Social Sentry — Bahria University",
            "location": "Islamabad",
            "duration": "Sep 2024 — Dec 2025",
            "description": [
                "Developed an AI-based cybersecurity web system for detecting phishing URLs and malicious emails in real time.",
                "Implemented TabNet, Wide Deep Neural Networks, CNN, and LSTM deep learning models for intelligent phishing detection.",
                "Built full-stack architecture using Django (backend), React (frontend), and SQLite3 (database).",
                "Designed automated pipelines to store new emails and URLs for retraining models, improving prediction accuracy over time.",
                "Developed secure login and authentication system using JWT with separate interfaces for Admin and User roles.",
                "Integrated dashboard for real-time monitoring of threats, detection logs, and model retraining cycles."
            ]
        }
    ],
    "projects": [
        {
            "id": 1,
            "title": "Social Sentry — AI Cyberattack Detection",
            "description": "An AI-based cybersecurity system capable of detecting phishing URLs and malicious emails in real time using deep learning models including TabNet, Wide Deep NN, CNN, and LSTM.",
            "tech": ["Django", "React", "SQLite3", "TensorFlow", "JWT", "Python"],
            "highlights": [
                "Real-time phishing URL and email detection",
                "Automated model retraining pipelines",
                "Admin & User role dashboards",
                "JWT-based authentication"
            ]
        },
        {
            "id": 2,
            "title": "Emotion Detector",
            "description": "A Python-based emotion detection system using OpenCV and CNNs to classify facial emotions in real time via webcam input.",
            "tech": ["Python", "OpenCV", "TensorFlow", "CNN", "Keras"],
            "highlights": [
                "Real-time webcam emotion classification",
                "CNN-based deep learning model",
                "Multiple emotion categories"
            ]
        },
        {
            "id": 3,
            "title": "Instagram Fake Profile Detection",
            "description": "A supervised machine learning model to detect fake Instagram profiles based on behavioral and textual features from public data.",
            "tech": ["Python", "scikit-learn", "pandas", "NumPy"],
            "highlights": [
                "Behavioral & textual feature extraction",
                "Supervised ML classification",
                "Public data analysis"
            ]
        },
        {
            "id": 4,
            "title": "Movie Recommendation System",
            "description": "A content-based recommendation system using TF-IDF and cosine similarity to suggest similar movies based on description inputs.",
            "tech": ["Python", "scikit-learn", "NLTK", "pandas"],
            "highlights": [
                "TF-IDF vectorization",
                "Cosine similarity matching",
                "Content-based filtering"
            ]
        }
    ],
    "skills": {
        "Programming Languages": ["Python", "JavaScript", "Kotlin"],
        "Web Development": ["Django", "React.js", "HTML", "CSS", "REST APIs"],
        "Mobile Development": ["Android (Kotlin)", "Firebase", "Material Design"],
        "AI & Machine Learning": ["Supervised Learning", "Unsupervised Learning", "Reinforcement Learning", "Model Evaluation", "Hyperparameter Tuning"],
        "Deep Learning": ["CNNs", "RNNs", "LSTMs", "Transformers", "TabNet", "Wide Deep NN", "YOLOv8", "YOLOv10"],
        "Libraries & Frameworks": ["TensorFlow", "Keras", "PyTorch", "scikit-learn", "OpenCV", "NLTK", "SpaCy", "pandas", "NumPy"],
        "Backend & Databases": ["Django", "PostgreSQL", "SQLite3", "Firebase", "RESTful APIs"],
        "Tools & Platforms": ["VS Code", "Android Studio", "Git", "GitHub", "Docker", "Google Colab", "Jupyter", "Linux"],
        "Deployment": ["Gunicorn", "Nginx", "FastAPI", "Flask", "Streamlit"]
    },
    "education": [
        {
            "degree": "Bachelors in Artificial Intelligence",
            "institution": "Bahria University",
            "location": "Islamabad, Pakistan",
            "year": "2022 — 2026"
        },
        {
            "degree": "HSSC (Intermediate)",
            "institution": "Punjab College",
            "location": "Rawalpindi, Pakistan",
            "year": "2021"
        },
        {
            "degree": "SSC (Matriculation)",
            "institution": "Beaconhouse School System",
            "location": "Rawalpindi, Pakistan",
            "year": "2019"
        }
    ]
}


@api_view(['GET'])
def portfolio_data(request):
    """Return all portfolio data."""
    return Response(PORTFOLIO_DATA)


@api_view(['GET'])
def personal_info(request):
    return Response(PORTFOLIO_DATA['personal'])


@api_view(['GET'])
def experience_list(request):
    return Response(PORTFOLIO_DATA['experience'])


@api_view(['GET'])
def projects_list(request):
    return Response(PORTFOLIO_DATA['projects'])


@api_view(['GET'])
def skills_list(request):
    return Response(PORTFOLIO_DATA['skills'])


@api_view(['GET'])
def education_list(request):
    return Response(PORTFOLIO_DATA['education'])


@api_view(['POST'])
def contact_submit(request):
    """Handle contact form submissions."""
    serializer = ContactMessageSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(
            {"message": "Thank you! Your message has been sent successfully."},
            status=status.HTTP_201_CREATED
        )
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
