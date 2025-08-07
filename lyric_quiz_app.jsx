import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const fullLyrics = [
  { question: "What is the correct opening lyric of the song?", options: ["The sun shines brightly", "The sky starts to dim", "A star falls to the earth", "The rain slowly falls"], answer: "The sun shines brightly" },
  { question: "What comes next after 'My little steps...'?", options: ["reach the blue sky", "head to a new place", "walk a narrow path", "dance with the shadows"], answer: "head to a new place" },
  { question: "Which line shows the spirit of the song?", options: ["I don’t want to leave", "My glorious heart shines", "Silent night comes again", "Your shadow always remains"], answer: "My glorious heart shines" },
  { question: "This song is best sung during...", options: ["Independence Day", "School farewell", "Flag ceremony", "Night reflection"], answer: "School farewell" },
  { question: "The meaning of 'my glorious heart' in the song is...", options: ["Deep sadness", "Joy and hope", "Past memories", "Endless loneliness"], answer: "Joy and hope" },
  { question: "The tone of this song feels...", options: ["Gloomy and sad", "Energetic and cheerful", "Tense and fast", "Slow and dark"], answer: "Energetic and cheerful" },
  { question: "The chorus of this song emphasizes...", options: ["Nature’s beauty", "Friend’s loyalty", "Dreams and aspirations", "Childhood struggles"], answer: "Dreams and aspirations" },
  { question: "The dominant musical instrument in this song is...", options: ["Acoustic guitar", "Violin", "Piano", "Drums"], answer: "Piano" },
  { question: "This song is sung by...", options: ["Children", "Elders", "Teachers", "Community leaders"], answer: "Children" },
  { question: "The message of the song is to...", options: ["Be lazy", "Dream and work hard", "Cry together", "Forget your goals"], answer: "Dream and work hard" },
  { question: "The background of the song's video shows...", options: ["A forest", "A school", "A beach", "A city"], answer: "A school" },
  { question: "What word is repeated in the chorus?", options: ["Glory", "Hope", "Love", "Shine"], answer: "Shine" },
  { question: "What is the emotion expressed by the singer?", options: ["Fear", "Confidence", "Sadness", "Boredom"], answer: "Confidence" },
  { question: "Which phrase is used to describe dreams?", options: ["Flying high", "Brightly shine", "Never ending", "Golden future"], answer: "Brightly shine" },
  { question: "The word 'gemilang' is best translated as...", options: ["Dark", "Lonely", "Glorious", "Simple"], answer: "Glorious" },
  { question: "The phrase 'walk on and on' means...", options: ["To be tired", "To keep going", "To cry", "To wait"], answer: "To keep going" },
  { question: "The melody of the song is...", options: ["Monotonous", "Cheerful", "Mysterious", "Sad"], answer: "Cheerful" },
  { question: "The lyric 'I see a light ahead' means...", options: ["There’s a fire", "There’s hope", "It’s dark", "Something is burning"], answer: "There’s hope" },
  { question: "The song encourages listeners to...", options: ["Give up", "Stay silent", "Be brave", "Be still"], answer: "Be brave" },
  { question: "The tempo of the song is...", options: ["Fast", "Very slow", "Medium", "Very fast"], answer: "Medium" },
  { question: "Which of these lines is NOT part of the song?", options: ["Step by step I move", "The mountain sings", "My heart shines bright", "My journey goes on"], answer: "The mountain sings" },
  { question: "The main theme of the song is...", options: ["Loneliness", "Nature", "Hope and achievement", "Mystery"], answer: "Hope and achievement" },
  { question: "Who is the song likely addressed to?", options: ["A friend", "The teacher", "The singer", "The future self"], answer: "The future self" },
  { question: "Which of the following is a symbol in the song?", options: ["Shadow", "Light", "Clock", "Book"], answer: "Light" },
  { question: "How does the singer describe the path ahead?", options: ["Dark and lonely", "Full of stones", "Bright and clear", "Unknown and scary"], answer: "Bright and clear" }
];

function shuffleAndSelect(array, count) {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

export default function LyricQuiz() {
  const [name, setName] = useState("");
  const [selectedQuestions, setSelectedQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const selected = shuffleAndSelect(fullLyrics, 10);
    setSelectedQuestions(selected);
    setAnswers(Array(10).fill(""));
  }, []);

  const handleChange = (index, value) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
  };

  const handleSubmit = () => {
    if (name.trim() === "") {
      alert("Please enter your name first.");
      return;
    }
    setSubmitted(true);
  };

  const handleRetry = () => {
    setName("");
    const selected = shuffleAndSelect(fullLyrics, 10);
    setSelectedQuestions(selected);
    setAnswers(Array(10).fill(""));
    setSubmitted(false);
  };

  const score = answers.filter((ans, idx) => ans === selectedQuestions[idx].answer).length;

  return (
    <div className="p-6 max-w-3xl mx-auto bg-gradient-to-br from-blue-100 via-pink-100 to-yellow-100 min-h-screen rounded-xl shadow-2xl border-4 border-white">
      <h1 className="text-4xl font-extrabold mb-6 text-center text-purple-700 drop-shadow">🎶 Song Quiz: Gemilang Hatiku 🎶</h1>

      {!submitted && (
        <div className="mb-6">
          <label className="block mb-2 font-semibold text-lg text-pink-700">Participant Name:</label>
          <input
            type="text"
            className="p-3 w-full border-2 border-pink-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />
        </div>
      )}

      <Card className="bg-white/70 backdrop-blur-md">
        <CardContent className="space-y-6 p-6">
          {selectedQuestions.map((item, idx) => (
            <div key={idx} className="space-y-3 bg-white p-4 rounded-xl shadow-md border-l-4 border-blue-300">
              <p className="font-semibold text-blue-800">
                {idx + 1}. {item.question}
              </p>
              {item.options.map((opt, i) => (
                <label key={i} className="flex items-center space-x-2 text-gray-700">
                  <input
                    type="radio"
                    name={`question-${idx}`}
                    value={opt}
                    disabled={submitted}
                    checked={answers[idx] === opt}
                    onChange={() => handleChange(idx, opt)}
                    className="accent-pink-500"
                  />
                  <span>{opt}</span>
                </label>
              ))}
              {submitted && (
                <p className={`text-sm ${answers[idx] === item.answer ? "text-green-600" : "text-red-500"}`}>
                  {answers[idx] === item.answer ? "✅ Correct!" : `❌ Correct answer: ${item.answer}`}
                </p>
              )}
            </div>
          ))}

          {!submitted ? (
            <Button onClick={handleSubmit} className="bg-pink-500 hover:bg-pink-600 text-white w-full py-2 rounded-xl text-lg">
              Submit Answers
            </Button>
          ) : (
            <div className="space-y-3 text-center">
              <p className="font-semibold text-lg text-purple-800">Name: {name}</p>
              <p className="font-semibold text-lg text-purple-800">
                Your Score: {score} / {selectedQuestions.length} ({Math.round((score / selectedQuestions.length) * 100)}%)
              </p>
              <Button onClick={handleRetry} variant="outline" className="border-pink-400 text-pink-600 hover:bg-pink-100 w-full py-2 rounded-xl">
                Try Again
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
