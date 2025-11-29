import React,{useState,useEffect} from 'react';
import axios from "axios";
import CameraCapture from './CameraCapture';

const ClothCard=()=>{

   const [clothes, setClothes] = useState([]);
   const [selectedCard,setSelectedCard]=useState(null);
   const [uploadedImage, setUploadedImage]=useState(null);
   const [swappedImage, setSwappedImage] = useState(null);
   const [showCamera, setShowCamera] = useState(false);
   const [isProcessing, setIsProcessing] = useState(false);


   useEffect (()=>{
       axios.get('/data/clothes.json')
           .then(response=>{
               console.log(response.data)
               if(Array.isArray(response.data)){
                   setClothes(response.data);
               } else{
                   console.log("fetched data is not an array")
               }
           })
           .catch(error=>console.log('error in fetching data',error));
   },[]);


   const handleButtonClick = (item) => {
        setSelectedCard(item.id);
        setSwappedImage(null);
        setUploadedImage(null);
};



   const handleImageUpload = (event)=>{
       const file = event.target.files[0];
       if (file){
           setUploadedImage(URL.createObjectURL(file));
           console.log(URL.createObjectURL(file))
       }
   }

   const handleCameraCapture = (file) => {
       setUploadedImage(URL.createObjectURL(file));
       setShowCamera(false);
       const dataTransfer = new DataTransfer();
       dataTransfer.items.add(file);
       const fileInput = document.querySelector(`#file-upload-${selectedCard}`);
       if (fileInput) {
           fileInput.files = dataTransfer.files;
       }
   };

   const handleUploadImage = async () => {
    setIsProcessing(true);
    const formData = new FormData();

    const targetImage = clothes.find(item => item.id === selectedCard)?.image;
    
    if (!targetImage) {
        console.error('Target image not found');
        setIsProcessing(false);
        return;
    }

    formData.append('target', targetImage);
    
    const sourceFile = document.querySelector(`#file-upload-${selectedCard}`).files[0];
    if (!sourceFile) {
        console.error('Source image not selected');
        setIsProcessing(false);
        return;
    }
    formData.append('source', sourceFile);

    try {
        const response = await axios.post('http://127.0.0.1:5000/face_swap', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            },
            responseType: 'blob'
        });

        const imageObjectURL = URL.createObjectURL(response.data);
        setSwappedImage(imageObjectURL);
    } catch (error) {
        console.error('Error processing image:', error);
        if (error.response) {
            console.error('Server response:', error.response.data);
        }
        alert('Failed to process image. Please try again.');
    } finally {
        setIsProcessing(false);
    }
};


    const handleDeleteImage = () => {
        setUploadedImage(null);
        setSwappedImage(null);
        const fileInput = document.querySelector(`#file-upload-${selectedCard}`);
        if (fileInput) {
            fileInput.value = '';
        }
    };


return (
    <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold text-gray-900 mb-2">Try On Your Perfect Outfit</h1>
                <p className="text-gray-600">Select an outfit and see how it looks on you with AI-powered virtual try-on</p>
            </div>

            {showCamera && (
                <CameraCapture 
                    onCapture={handleCameraCapture}
                    onClose={() => setShowCamera(false)}
                />
            )}
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {clothes.map((item) => (
                    <div key={item.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                        <div className="relative h-80 overflow-hidden group">
                            <img 
                                src={item.image} 
                                alt={item.description} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                            />
                            <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full shadow-md">
                                <span className="text-indigo-600 font-bold">${item.price}</span>
                            </div>
                        </div>
                        
                        <div className="p-5">
                            <h3 className="text-lg font-semibold text-gray-800 mb-3">{item.description}</h3>
                            
                            <button
                                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2.5 px-4 rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 font-medium shadow-md"
                                onClick={() => handleButtonClick(item)}
                            >
                                Try This Outfit
                            </button>
                            
                            {selectedCard === item.id && (
                                <div className="mt-5 space-y-4">
                                    <div className="bg-gray-50 p-4 rounded-lg">
                                        <p className="text-sm font-medium text-gray-700 mb-3">Choose how to upload your photo:</p>
                                        <div className="grid grid-cols-2 gap-3">
                                            <button
                                                onClick={() => setShowCamera(true)}
                                                className="flex items-center justify-center gap-2 bg-purple-100 text-purple-700 py-2.5 px-3 rounded-lg hover:bg-purple-200 transition-colors duration-200 font-medium"
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                                </svg>
                                                Camera
                                            </button>
                                            <label htmlFor={`file-upload-${item.id}`} className="flex items-center justify-center gap-2 bg-indigo-100 text-indigo-700 py-2.5 px-3 rounded-lg hover:bg-indigo-200 transition-colors duration-200 cursor-pointer font-medium">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                                </svg>
                                                Upload
                                                <input id={`file-upload-${item.id}`} className="hidden" type="file" accept="image/*" onChange={handleImageUpload} />
                                            </label>
                                        </div>
                                    </div>
                                    
                                    {uploadedImage && (
                                        <div className="bg-white border-2 border-gray-200 rounded-lg p-4">
                                            <p className="text-sm font-medium text-gray-700 mb-2">Your Photo:</p>
                                            <img src={uploadedImage} alt="upload" className="w-full h-48 object-cover rounded-lg mb-3" />
                                            <div className='grid grid-cols-2 gap-3'>
                                                <button
                                                    className="flex items-center justify-center gap-2 bg-green-600 text-white py-2.5 px-4 rounded-lg hover:bg-green-700 transition-colors duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
                                                    onClick={handleUploadImage}
                                                    disabled={isProcessing}
                                                >
                                                    {isProcessing ? (
                                                        <>
                                                            <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                            </svg>
                                                            Processing...
                                                        </>
                                                    ) : (
                                                        'Apply Try-On'
                                                    )}
                                                </button>
                                                <button
                                                    className="bg-red-600 text-white py-2.5 px-4 rounded-lg hover:bg-red-700 transition-colors duration-200 font-medium"
                                                    onClick={handleDeleteImage}
                                                    disabled={isProcessing}
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                            
                            {selectedCard === item.id && swappedImage && (
                                <div className="mt-5 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-lg p-4">
                                    <div className="flex items-center gap-2 mb-3">
                                        <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        <p className="text-sm font-semibold text-green-800">Your Virtual Try-On Result:</p>
                                    </div>
                                    <img src={swappedImage} alt="Result" className="w-full rounded-lg shadow-lg" />
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);
}


export default ClothCard;
