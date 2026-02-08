import "./Form.css";
import Captcha from "../Captcha/Captcha.jsx";
import { useState } from "react";

const Form = () => {
  const [formData, setFormData] = useState("");
  const [captchaPassed, setCaptchaPassed] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    setFormData(e.target.value);
  };

  const handleCaptchaSuccess = () => {
    setCaptchaPassed(true);
  };

  const handleCaptchaFail = () => {
    setCaptchaPassed(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (captchaPassed) {
      setIsSubmitted(true);
      console.log("Данные отправлены:", formData);
    }
  };
  

  return (
    <div>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={formData}
          onChange={handleInputChange}
          placeholder="Введите комментарий"
          disabled={isSubmitted}
          className="comment"
        />
        {!captchaPassed ? (
          <>
            {/* <div className="fail-message">
              Попробуй еще раз, Жаным
            </div> */}
            
            <Captcha
              onCaptchaSuccess={handleCaptchaSuccess}
              onCaptchaFail={handleCaptchaFail}
            />
          </>
        ) : (
          <button type="submit" className="captcha-submit">
            Отправить
          </button>
        )}
      </form>
      {!isSubmitted ? '' :
        <div className="success-message">
          Данные успешно отправлены, Жаным
        </div>
      }
    </div>
  );
};

export default Form;
