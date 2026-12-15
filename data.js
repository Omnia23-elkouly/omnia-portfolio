export const profile = {
  name: 'Omnia Gamal Elkhouly',
  email: 'omnnyagamal@gmail.com',
  github: 'https://github.com/Omnia23-elkouly',
}

// Add each repository URL to `repo`. `steps` draws the project diagram.
export const projects = [
  { title: 'Smart Cart Using Computer Vision', area: 'Computer vision · Graduation project', visual: 'vision', repo: '',
    text: 'A real-time product detection system with a custom-trained YOLO model and object tracking. Line-crossing detection and Firebase integration confirm items into the cart automatically.',
    steps: ['Camera', 'YOLO detection', 'Tracking', 'Line crossing', 'Firebase cart'],
    tech: ['Python', 'YOLO', 'OpenCV', 'Raspberry Pi', 'Firebase'] },
  { title: 'Document Question Answering with RAG', area: 'Generative AI', visual: 'rag', repo: '',
    text: 'Retrieves information from uploaded documents and answers user questions, using LLM APIs to generate context-aware responses.',
    steps: ['Documents', 'Retrieval', 'LLM API', 'Answer'],
    tech: ['Python', 'FastAPI', 'RAG', 'LLM APIs'] },
  { title: 'Fake News Detection', area: 'Natural language processing', repo: '',
    text: 'A fake news classification model built with NLP and a pre-trained Transformer.',
    steps: ['News text', 'Transformer', 'Classification'],
    tech: ['Python', 'Hugging Face', 'Scikit-learn', 'TensorFlow', 'Keras'] },
  { title: 'Machine Unlearning for Bioinformatics', area: 'Data privacy research', repo: '',
    text: 'Explored techniques to remove the influence of specific training data from trained models, applying ML and DL to a data privacy problem.',
    steps: ['Trained model', 'Data to forget', 'Unlearning'],
    tech: ['Python', 'Scikit-learn', 'TensorFlow', 'PyTorch'] },
  { title: 'Voice Command Recognition for IoT', area: 'Speech recognition', repo: '',
    text: 'Trained and evaluated a speech recognition model that classifies voice commands for IoT devices.',
    steps: ['Voice', 'Speech model', 'Command'],
    tech: ['Python', 'TensorFlow', 'Keras'] },
  { title: 'Movie Application', area: 'Mobile development', repo: '',
    text: 'A cross-platform movie app built with Flutter and the TMDb API, with movie search and favorites.',
    steps: ['TMDb API', 'Flutter app', 'Search and favorites'],
    tech: ['Flutter', 'Dart', 'Firebase', 'REST API'] },
]

export const skills = [
  ['Programming', 'Python, C++, SQL, Dart'],
  ['Machine learning and deep learning', 'Machine Learning, Deep Learning, Model Training, Model Evaluation, Data Preprocessing, Scikit-learn'],
  ['Generative AI and NLP', 'LLMs, RAG, Prompt Engineering, Hugging Face, NLP, Transformer Models'],
  ['Computer vision', 'YOLO, OpenCV, Object Detection, EasyOCR'],
  ['Frameworks and libraries', 'TensorFlow, PyTorch, Keras, Pandas, NumPy'],
  ['Tools and development', 'FastAPI, REST APIs, Git, GitHub, Jupyter Notebook, Google Colab'],
]

export const education = [
  ['2022–2026', 'Bachelor’s Degree in Computer Science and Artificial Intelligence', 'Pharos University in Alexandria. GPA 3.68/4.00. Specialization in AI and Machine Learning.'],
  ['2025', 'Professional Diploma in Data Science', 'Arabian Academy'],
  ['2024', 'Flutter and Mobile Application Development', 'Route Academy'],
]
