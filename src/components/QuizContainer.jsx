import Quiz from "./Quiz";

function QuizContainer() {
    const quizData = {
        question: "Какой язык используется в React?",
        answers: ["Python", "Java", "JavaScript", "C++",],
        correctAnswer: "JavaScript",
    };

    return <Quiz {...quizData} />;
}

export default QuizContainer;

