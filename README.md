# XFakeNet - Multimodal Fake News Detection

![Language Composition](https://img.shields.io/badge/Jupyter%20Notebook-97%25-blue?style=flat-square) ![JavaScript](https://img.shields.io/badge/JavaScript-2.4%25-yellow?style=flat-square) ![Other](https://img.shields.io/badge/Other-0.6%25-gray?style=flat-square)

A production-grade, multimodal fake news detection system combining deep learning models with an interactive web-based frontend for real-time fake news analysis.

## 🎯 Project Overview

XFakeNet is an academic research project that detects fake news by analyzing both **text and image content** of news articles. The system provides:

- **Multimodal Analysis**: Combines text and image inputs for comprehensive fake news detection
- **Visual Explanations**: Grad-CAM attention maps and token-level sentiment highlighting
- **Interactive Demo**: React-based frontend with real-time prediction simulation
- **Model Comparison**: Side-by-side comparison of different detection models
- **Explainable AI**: Detailed breakdown of model decision-making process

## 📁 Repository Structure

```
Xfake_net/
├── XFakeNet_Final.ipynb           # Main Jupyter notebook with model training & evaluation
├── multimodal_validate.tsv         # Validation dataset (16MB+)
├── multimodal_test_public.tsv      # Public test dataset (16MB+)
├── PROJECT_CONTEXT.md              # Detailed frontend architecture documentation
├── Input News article (text + image) → Output RealFake label + Confidence + Explanation.pptx
├── frontend/                       # React + Vite frontend application
│   ├── src/
│   │   ├── components/
│   │   │   ├── DetectionDemo.jsx       # Core interactive prediction playground
│   │   │   ├── AblationChart.jsx       # Model comparison charts
│   │   │   ├── DatasetExplorer.jsx     # Filterable dataset samples
│   │   │   ├── GradCamPanel.jsx        # Visual attention heatmaps
│   │   │   ├── HeroSection.jsx         # Landing section
│   │   │   ├── PipelineDiagram.jsx     # Data flow visualization
│   │   │   ├── TokenAttention.jsx      # Word-level sentiment highlighting
│   │   │   └── XAIShowcase.jsx         # Explainable AI examples
│   │   ├── data/
│   │   │   └── sample_data.json        # Parsed dataset samples
│   │   ├── utils/
│   │   │   ├── mockPredict.js          # Mock inference engine
│   │   │   └── tokenWeights.js         # Token weight assignment logic
│   │   ├── App.jsx                     # Main application
│   │   ├── main.jsx                    # React entry point
│   │   └── index.css                   # Global styles & animations
│   ├── public/                     # Static assets
│   ├── package.json                # Dependencies (React 19, Vite, lucide-react)
│   ├── vite.config.js              # Vite configuration
│   └── extract_data.py             # Python script to seed sample data
└── .gitignore
```

## 🚀 Features

### 1. **Multimodal Detection**
- Analyzes text headlines and article images
- Combines multiple deep learning models (DistilBERT, ResNet, Vision Transformers)
- Provides confidence scores and explainability metrics

### 2. **Interactive Frontend**
- **Real-time Demo**: Upload news articles or use quick-load examples
- **Visual Heatmaps**: Grad-CAM attention maps overlay on images
- **Token Highlighting**: Color-coded sentiment analysis for text
- **Terminal Output**: Typewriter-effect explanation of predictions
- **Light/Dark Modes**: Optimized for projector presentations

### 3. **Explainable AI (XAI)**
- Token-level importance scoring
- Model ablation studies
- Attention visualization
- Decision boundary analysis

### 4. **Dataset Exploration**
- Filtered grid view of 40+ validated news samples
- Real/Fake classification labels
- Confidence metrics and explanations

## 🛠️ Tech Stack

### Backend (Jupyter Notebook)
- **Python 3.8+**
- **PyTorch/TensorFlow**: Deep learning framework
- **Transformers**: HuggingFace models (DistilBERT)
- **PIL/OpenCV**: Image processing
- **scikit-learn**: ML utilities
- **pandas/numpy**: Data processing

### Frontend
- **React 19.2.4**: UI framework
- **Vite 8.0.4**: Build tool
- **Vanilla CSS**: Custom styling with glassmorphism effects
- **lucide-react 1.8.0**: Icon library
- **Node.js**: JavaScript runtime

## 📋 Setup & Installation

### Prerequisites
- **Python 3.8+** (for Jupyter notebook)
- **Node.js 18+** (for frontend)
- **npm** or **yarn** (Node package manager)

### Step 1: Clone the Repository
```bash
git clone https://github.com/debug-create/Xfake_net.git
cd Xfake_net
```

### Step 2: Run the Jupyter Notebook
```bash
# Install Python dependencies
pip install -r requirements.txt  # (if available)
# or manually install:
pip install jupyter torch transformers pillow opencv-python pandas numpy scikit-learn

# Launch Jupyter
jupyter notebook XFakeNet_Final.ipynb
```

### Step 3: Setup Frontend
```bash
cd frontend

# Install Node dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The frontend will be available at `http://localhost:5173` (default Vite port).

## 🔧 Environment Variables

Create a `.env` file in the `frontend/` directory:

```env
VITE_API_URL=http://localhost:8000/predict
```

If `VITE_API_URL` is set and the backend is live, the frontend will use real predictions. Otherwise, it falls back to mock predictions for demo purposes.

## 📊 Dataset

### Validation Set (`multimodal_validate.tsv`)
- Size: ~16MB
- Format: Tab-separated values
- Columns: News ID, Headline, Image URL/Path, Label (Real/Fake), Confidence, Explanation

### Test Set (`multimodal_test_public.tsv`)
- Size: ~16MB
- Public test dataset for benchmarking

### Sample Data
The frontend includes `sample_data.json` with 40+ curated examples for the interactive demo.

## 🚀 Deployment

### Deploy Frontend to GitHub Pages
```bash
cd frontend
npm run build

# Commit and push to gh-pages branch
git subtree push --prefix frontend/dist origin gh-pages
```

### Deploy Frontend to Vercel
```bash
npm i -g vercel

cd frontend
vercel
```

### Deploy Backend
The Jupyter notebook can be deployed using:
- **Binder**: Interactive notebook hosting
- **Hugging Face Spaces**: ML model hosting
- **Google Colab**: Free GPU access
- **Custom Server**: Flask/FastAPI wrapper around the model

## 🔍 How It Works

### 1. **User Input**
- User uploads a news article (text + image) or selects a quick-load example

### 2. **Preprocessing**
- Text: Tokenization, normalization, and encoding
- Image: Resizing, normalization, and augmentation

### 3. **Model Inference**
- Text model (DistilBERT) analyzes headline for linguistic patterns
- Image model (ResNet/ViT) analyzes visual content for authenticity
- Ensemble model combines both signals

### 4. **Explainability**
- Token attention weights are computed
- Grad-CAM heatmaps visualize important image regions
- Model predictions are explained in natural language

### 5. **Results Display**
- Real/Fake classification with confidence score
- Visual attention overlays
- Feature importance breakdown

## 📈 Performance Metrics

Refer to `XFakeNet_Final.ipynb` for:
- Accuracy, Precision, Recall, F1-Score
- ROC-AUC curves
- Confusion matrices
- Cross-validation results
- Ablation study comparisons

## 🎨 Visual Design

The frontend uses a **glassmorphism** design language:
- **Color Palette**: Cyan (#45E5CE), Purple (#9D4EDD), Red (#FF4B6E), Green (#32D583)
- **Typography**: Modern sans-serif with high contrast
- **Effects**: Frosted glass cards, blur backgrounds, floating animations
- **Accessibility**: Light mode toggle for projector presentations

## 📝 License

Not specified. Please contact the author for licensing information.

## 👨‍💻 Author

**debug-create** - GitHub Profile: [@debug-create](https://github.com/debug-create)

## 📧 Contact & Support

For questions or issues:
- Open a GitHub Issue: [Create Issue](https://github.com/debug-create/Xfake_net/issues)
- Check the [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) for detailed architecture documentation

## 🔗 Related Resources

- [Transformer Models (HuggingFace)](https://huggingface.co/models)
- [Grad-CAM Visualization](https://github.com/jacobgil/pytorch-grad-cam)
- [Multimodal Deep Learning](https://arxiv.org/list/cs.CV)
- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)

---

**Last Updated**: April 2026  
**Repository Size**: ~17.5 MB  
**Language**: 97% Jupyter Notebook, 2.4% JavaScript, 0.6% Other
