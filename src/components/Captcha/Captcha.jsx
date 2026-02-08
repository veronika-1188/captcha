import { useCallback, useEffect, useState } from "react";
import "./Captcha.css";
import axios from 'axios';

const Captcha = ({ onCaptchaSuccess, onCaptchaFail }) => {
  const [images, setImages] = useState([]);
  const [targetImages, setTargetImages] = useState([]);
  const [selectedImages, setSelectedImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [failMessage, setFailMessage] = useState('');


  useEffect(() => {
    loadCaptchaImages();
  }, []);

  const loadCaptchaImages = useCallback (async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await axios.get("/images.json");
      const { images: loadedImages, targetImages: loadedTarget } =
        response.data;


      const targetImagesInLoaded = loadedImages.filter(img => 
      loadedTarget.includes(img)
    );
    
    // Получаем все остальные изображения (кроме целевых)
    const otherImages = loadedImages.filter(img => 
      !loadedTarget.includes(img)
    );

    

    const itogImg = targetImagesInLoaded + otherImages
    console.log(itogImg)
      const shuffledImages = shuffleArray(loadedImages);
      setImages(shuffledImages.slice(0, 9));
      setTargetImages(loadedTarget);
      setSelectedImages([]);
    } catch (e) {
      setError("Не удалось загрузить изображения");
      console.error("Ошибка при загрузке изображений", e);
    } finally {
      setLoading(false);
    }
  });

  const shuffleArray = (array) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  const handleImageClick = (index) => {
    setFailMessage('')
    if (selectedImages.includes(index)) {
      setSelectedImages(selectedImages.filter(i => i !== index));
    } else {
      if (selectedImages.length < 3) {
        setSelectedImages([...selectedImages, index]);
      }
    }
  };

  const handleSubmit = () => {
    const selectedImageUrls = selectedImages.map(index => images[index]);
    const isMatch = targetImages.every(target =>
      selectedImageUrls.includes(target),
    );

    if (isMatch && selectedImageUrls.length === targetImages.length) {
      onCaptchaSuccess();
    } else {
      onCaptchaFail();
      setFailMessage('Попробуй еще раз, Жаным')
      loadCaptchaImages();
    }
  };
  const isImageSelected = (index) => selectedImages.includes(index);

  if (loading) {
    return <div>Загрузка...</div>
  }
   if (error){
    return <div>Error: {error}</div>
  }

  // const ShowCaptchaFail = () =>{
  //   return (
  //     <div className="fail-message">
  //             Попробуй еще раз, Жаным
  //           </div>
  //   )
  // }
  

  return (
    <div className="captcha-container">
      <h2>Для отправки комментария вам необходимо пройти captcha ниже</h2>
      <h3>Выбери 3 картинки где есть капибара</h3>
      <div className="captcha-grid">
        {images.map((image, index) => (
          <div
            key={index}
            className={`captcha-item ${isImageSelected(index) ? 'selected' : ''}`}
            onClick={() => handleImageClick(index)}
          >
            <img
              src={image}
              alt={`captcha-${index}`}
              className="captcha-image"
            />
          </div>
        ))}
      </div>
      <button
        className="captcha-submit"
        onClick={handleSubmit}
        disabled={selectedImages.length !== 3}
      >
        Проверить
      </button>
      <div className="fail-message">
        {failMessage}
      </div>
    </div>
  );
};

export default Captcha;
