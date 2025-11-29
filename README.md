# Virtual Try-On Platform

Welcome to the Virtual Try-On Platform! This project allows users to visualize how clothing will look on them by using advanced AI-powered face-swapping technology. Users can upload their photo or use their webcam to capture an image, then seamlessly swap their face with fashion models wearing different outfits.

## Features

- **AI Face Swapping:** Accurately swaps the user's face with fashion models using InsightFace and face-swapping models
- **Live Camera Capture:** Take photos directly from your webcam for instant try-on
- **File Upload:** Upload existing photos for virtual try-on
- **Real-time Processing:** See results within seconds using CPU-optimized inference
- **Modern UI:** Professional, responsive interface built with React and Tailwind CSS
- **Multiple Outfits:** Browse and try on various clothing styles

## Tech Stack

### Frontend
- **React 18** - Modern UI library
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API requests

### Backend
- **Flask** - Python web framework
- **InsightFace** - Face detection and analysis
- **ONNX Runtime** - Optimized model inference (CPU)
- **OpenCV** - Image processing
- **Pillow** - Image manipulation

### AI/ML Models
- **inswapper_128.onnx** - Face swapping model
- **buffalo_l** - Face detection and recognition models

## Installation

### Prerequisites
- Python 3.10+
- Node.js 16+
- pip and npm

### Backend Setup

1. Clone the repository:
    ```bash
    git clone https://github.com/URK23CS1225/virtualtryon.git
    cd virtualtryon
    ```

2. Navigate to the backend directory:
    ```bash
    cd roop
    ```

3. Install Python dependencies:
    ```bash
    pip install -r requirements.txt
    ```

4. Run the Flask server:
    ```bash
    python server.py
    ```
    The backend will run on `http://127.0.0.1:5000`

### Frontend Setup

1. Navigate to the frontend directory:
    ```bash
    cd frontend
    ```

2. Install dependencies:
    ```bash
    npm install
    ```

3. Start the development server:
    ```bash
    npm run dev
    ```
    The frontend will run on `http://localhost:5173`

## Usage

1. Open your browser and go to `http://localhost:5173`
2. Browse through the available outfits
3. Click "Try This Outfit" on any clothing item
4. Choose to either:
   - **Use Camera**: Capture a photo using your webcam
   - **Upload File**: Select an existing photo from your device
5. Click "Apply Try-On" to process the image
6. View your result showing your face on the model wearing the outfit

## Project Structure

```
VirtualTryOnPlatform/
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── Navbar.jsx
│   │   │   ├── ClothCard.jsx
│   │   │   └── CameraCapture.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   │   └── data/
│   │       └── clothes.json # Outfit catalog
│   └── package.json
├── roop/                    # Python backend
│   ├── server.py           # Flask API server
│   ├── face_swap_simple.py # Face swap script
│   ├── requirements.txt    # Python dependencies
│   └── roop/              # Core face-swapping modules
├── .gitignore
├── LICENSE
└── README.md
```

## How It Works

1. **User uploads/captures photo**: Frontend sends the user's photo to the backend
2. **Backend downloads model image**: Fetches the outfit image from the catalog
3. **Face detection**: InsightFace detects faces in both images
4. **Face swapping**: The inswapper model swaps the user's face onto the model
5. **Result returned**: Processed image is sent back to the frontend and displayed

## Future Enhancements

### Planned Features
- **Full Body Try-On**: Implement VITON/HR-VITON for realistic garment transfer to user's body
- **Pose Estimation**: Match user's pose to model's pose using OpenPose or MediaPipe
- **3D Body Reconstruction**: Create 3D avatars using SMPL/SMPL-X models
- **AR/VR Integration**: Real-time try-on using ARKit, ARCore, or WebXR
- **Size Recommendations**: ML-based size prediction from body measurements
- **Multi-view Synthesis**: Generate 360° views of outfits
- **Skin Tone Adaptation**: Adjust outfit colors to complement user's skin tone
- **User Accounts**: Save favorites, history, and preferences
- **Shopping Cart**: Add e-commerce functionality

## Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- InsightFace for face detection models
- ONNX Runtime for optimized inference
- React and Tailwind CSS communities
