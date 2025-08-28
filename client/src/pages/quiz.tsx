import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

interface QuizQuestion {
  id: number;
  question: string;
  options: {
    label: string;
    value: string;
    isCorrect: boolean;
  }[];
}

const questions: QuizQuestion[] = [
  {
    id: 1,
    question: "¿Cuál es el país más pequeño del mundo?",
    options: [
      { label: "A) Mónaco", value: "A", isCorrect: false },
      { label: "B) Vaticano", value: "B", isCorrect: true },
      { label: "C) San Marino", value: "C", isCorrect: false },
      { label: "D) Malta", value: "D", isCorrect: false }
    ]
  },
  {
    id: 2,
    question: "¿Qué animal puede vivir más tiempo sin agua?",
    options: [
      { label: "A) Camello", value: "A", isCorrect: false },
      { label: "B) Rata del desierto", value: "B", isCorrect: true },
      { label: "C) Escorpión", value: "C", isCorrect: false },
      { label: "D) Serpiente", value: "D", isCorrect: false }
    ]
  },
  {
    id: 3,
    question: "¿En qué año se inventó la primera plancha eléctrica?",
    options: [
      { label: "A) 1920", value: "A", isCorrect: false },
      { label: "B) 1882", value: "B", isCorrect: true },
      { label: "C) 1901", value: "C", isCorrect: false },
      { label: "D) 1895", value: "D", isCorrect: false }
    ]
  },
  {
    id: 4,
    question: "¿Cuántos corazones tiene un pulpo?",
    options: [
      { label: "A) 2", value: "A", isCorrect: false },
      { label: "B) 3", value: "B", isCorrect: true },
      { label: "C) 4", value: "C", isCorrect: false },
      { label: "D) 1", value: "D", isCorrect: false }
    ]
  }
];

export default function Quiz() {
  const [currentStage, setCurrentStage] = useState<'welcome' | 'quiz' | 'congratulations'>('welcome');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [score, setScore] = useState(0);
  const [showDiscountModal, setShowDiscountModal] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const progress = currentStage === 'welcome' ? 0 : 
                  currentStage === 'congratulations' ? 100 : 
                  ((currentQuestion + 1) / questions.length) * 100;

  const startQuiz = () => {
    setCurrentStage('quiz');
    setCurrentQuestion(0);
  };

  const selectAnswer = (questionId: number, answer: string) => {
    setSelectedAnswers(prev => ({ ...prev, [questionId]: answer }));
    
    // Check if answer is correct
    const question = questions[currentQuestion];
    const selectedOption = question.options.find(opt => opt.value === answer);
    if (selectedOption?.isCorrect) {
      setScore(prev => prev + 1);
      showToast();
    }
  };

  const showToast = () => {
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 2000);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setCurrentStage('congratulations');
    }
  };

  const openDiscountModal = () => {
    setShowDiscountModal(true);
  };

  const closeDiscountModal = () => {
    setShowDiscountModal(false);
  };

  const redeemDiscount = () => {
    alert('¡Descuento canjeado exitosamente! Serás redirigido a la página del producto.');
    closeDiscountModal();
    window.open('https://hypercart.shop/pages/plancha-a-vapor', '_blank');
  };

  const currentQuestionData = questions[currentQuestion];
  const currentAnswer = selectedAnswers[currentQuestionData?.id];
  const canProceed = currentAnswer !== undefined;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-hypercart-white shadow-sm py-4 px-4 sticky top-0 z-40">
        <div className="max-w-md mx-auto flex justify-center">
          <img 
            src="https://i.postimg.cc/2yxJgRsh/1d819b50-2878-4445-9115-9c2430a77940-removalai-preview.png" 
            alt="Hypercart Logo" 
            className="h-12 w-auto"
          />
        </div>
      </header>

      {/* Progress Bar */}
      {currentStage !== 'welcome' && (
        <div className="bg-hypercart-white px-4 py-3 shadow-sm">
          <div className="max-w-md mx-auto">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-foreground">Progreso</span>
              <span className="text-sm font-medium text-hypercart-orange">
                {currentStage === 'congratulations' ? '4 de 4 - ¡Completado!' : `${currentQuestion + 1} de 4`}
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="px-4 py-6">
        <div className="max-w-md mx-auto">
          {/* Welcome Screen */}
          {currentStage === 'welcome' && (
            <div className="fade-in">
              <Card className="question-card rounded-2xl p-6 mb-6">
                <div className="text-center mb-6">
                  <h1 className="text-2xl font-bold text-foreground mb-3">
                    ¡Bienvenido al Quiz Hypercart! 🎉
                  </h1>
                  <p className="text-foreground opacity-80 leading-relaxed">
                    Responde 4 preguntas curiosas y fáciles para ganar hasta 
                    <span className="font-bold text-hypercart-orange"> 70% de descuento</span> 
                    en nuestra Plancha a Vapor
                  </p>
                </div>
                <Button 
                  onClick={startQuiz}
                  className="w-full bg-hypercart-orange text-white font-semibold py-4 px-6 rounded-xl hover:bg-orange-500 transition-all duration-300 transform hover:scale-105"
                  data-testid="button-start-quiz"
                >
                  ¡Comenzar Quiz!
                </Button>
              </Card>
            </div>
          )}

          {/* Quiz Questions */}
          {currentStage === 'quiz' && currentQuestionData && (
            <div className="slide-in">
              <Card className="question-card rounded-2xl p-6 mb-6">
                <h2 className="text-xl font-bold text-foreground mb-4">
                  Pregunta {currentQuestion + 1}: {currentQuestionData.question}
                </h2>
                <div className="space-y-3">
                  {currentQuestionData.options.map((option) => {
                    const isSelected = currentAnswer === option.value;
                    const isCorrect = option.isCorrect && isSelected;
                    
                    return (
                      <div
                        key={option.value}
                        onClick={() => selectAnswer(currentQuestionData.id, option.value)}
                        className={`answer-option border-2 rounded-xl p-4 cursor-pointer transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg ${
                          isCorrect
                            ? 'bg-green-500 text-white border-green-500 transform -translate-y-1'
                            : isSelected
                            ? 'bg-hypercart-orange text-white border-hypercart-orange transform -translate-y-1'
                            : 'bg-hypercart-white text-gray-800 border-gray-200 hover:border-hypercart-orange'
                        }`}
                        data-testid={`option-${option.value.toLowerCase()}`}
                      >
                        <span className="font-medium">{option.label}</span>
                      </div>
                    );
                  })}
                </div>
              </Card>
              <Button
                onClick={nextQuestion}
                disabled={!canProceed}
                className={`w-full font-semibold py-4 px-6 rounded-xl transition-all duration-300 ${
                  canProceed 
                    ? 'bg-hypercart-orange text-white hover:bg-orange-500' 
                    : 'bg-gray-300 text-gray-500'
                }`}
                data-testid="button-next-question"
              >
                {currentQuestion < questions.length - 1 ? 'Siguiente Pregunta' : 'Finalizar Quiz'}
              </Button>
            </div>
          )}

          {/* Congratulations Screen */}
          {currentStage === 'congratulations' && (
            <div className="bounce-in">
              <Card className="question-card rounded-2xl p-6 mb-6 text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  ¡Felicitaciones!
                </h2>
                <p className="text-foreground opacity-80 mb-6 leading-relaxed">
                  Has completado exitosamente nuestro quiz. Como recompensa, 
                  tienes un descuento especial esperándote.
                </p>
                <Button
                  onClick={openDiscountModal}
                  className="w-full bg-success text-white font-semibold py-4 px-6 rounded-xl hover:bg-green-600 transition-all duration-300 transform hover:scale-105"
                  data-testid="button-show-prize"
                >
                  ¡Ver Mi Premio!
                </Button>
              </Card>
            </div>
          )}
        </div>
      </main>

      {/* Discount Modal */}
      {showDiscountModal && (
        <div 
          className="fixed inset-0 modal-backdrop flex items-center justify-center z-50 p-4"
          onClick={(e) => e.target === e.currentTarget && closeDiscountModal()}
        >
          <div className="bg-hypercart-white rounded-2xl max-w-sm w-full p-6 bounce-in shadow-2xl">
            <div className="text-center">
              <div className="text-5xl mb-4">🎁</div>
              <h3 className="text-2xl font-bold text-foreground mb-3">
                ¡Tu Descuento Está Aquí!
              </h3>
              <div className="bg-hypercart-orange text-white rounded-xl p-4 mb-4">
                <div className="text-3xl font-bold mb-1">70% OFF</div>
                <div className="text-sm opacity-90">Plancha a Vapor Premium</div>
              </div>
              <p className="text-foreground opacity-80 mb-6 text-sm leading-relaxed">
                Obtén nuestra Plancha a Vapor de calidad profesional con un increíble 70% de descuento. 
                ¡Oferta limitada!
              </p>
              
              <img 
                src="https://i.postimg.cc/x19H0rWq/assets-task-01k0yvr0xcehka98gdp94k83m8-1753382481-img-0-1.webp" 
                alt="Plancha a Vapor Premium" 
                className="w-full h-48 object-contain rounded-lg mb-4"
              />
              
              <div className="space-y-3">
                <Button
                  onClick={redeemDiscount}
                  className="w-full bg-hypercart-orange text-white font-semibold py-4 px-6 rounded-xl hover:bg-orange-500 transition-all duration-300 transform hover:scale-105"
                  data-testid="button-redeem-discount"
                >
                  ¡Canjear Descuento!
                </Button>
                <Button
                  variant="ghost"
                  onClick={closeDiscountModal}
                  className="w-full text-gray-500 font-medium py-2 hover:text-foreground transition-colors duration-300"
                  data-testid="button-close-modal"
                >
                  Tal vez más tarde
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {showSuccessToast && (
        <div className="fixed top-4 right-4 bg-success text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-in slide-in-from-right">
          <span className="font-medium">¡Respuesta correcta! ✓</span>
        </div>
      )}
    </div>
  );
}
