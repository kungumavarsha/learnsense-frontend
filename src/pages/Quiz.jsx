import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import { SettingsContext } from '../contexts/SettingsContext';
import { Volume2, Mic, Pause, Square, ChevronLeft, Brain, CheckCircle2, AlertCircle } from 'lucide-react';

const courseQuestions = {
  frontend: {
    t1: [
      { text: 'What does HTML stand for?', options: ['Hyper Text Markup Language', 'Hyperlinks and Text Markup Language', 'Home Tool Markup Language'], answer: 0 },
      { text: 'Who is making the Web standards?', options: ['Mozilla', 'Google', 'The World Wide Web Consortium'], answer: 2 },
      { text: 'Choose the correct HTML element for the largest heading:', options: ['<head>', '<h6>', '<h1>'], answer: 2 },
      { text: 'What is the correct HTML element for inserting a line break?', options: ['<lb>', '<br>', '<break>'], answer: 1 },
      { text: 'What is the correct HTML for adding a background color?', options: ['<body bg="yellow">', '<body style="background-color:yellow;">', '<background>yellow</background>'], answer: 1 }
    ],
    t2: [
      { text: 'Which HTML element is used to specify a footer for a document or section?', options: ['<bottom>', '<footer>', '<section>'], answer: 1 },
      { text: 'In HTML, which attribute is used to specify an alternate text for an image, if the image cannot be displayed?', options: ['title', 'alt', 'src'], answer: 1 },
      { text: 'What is the correct HTML for creating a hyperlink?', options: ['<a href="http://www.google.com">Google</a>', '<a>http://www.google.com</a>', '<a url="http://www.google.com">Google</a>'], answer: 0 },
      { text: 'Which character is used to indicate an end tag?', options: ['*', '<', '/'], answer: 2 },
      { text: 'How can you make a numbered list?', options: ['<list>', '<ul>', '<ol>'], answer: 2 }
    ],
    t3: [
      { text: 'What does CSS stand for?', options: ['Colorful Style Sheets', 'Cascading Style Sheets', 'Computer Style Sheets'], answer: 1 },
      { text: 'Which HTML tag is used to define an internal style sheet?', options: ['<script>', '<style>', '<css>'], answer: 1 },
      { text: 'Which HTML attribute is used to define inline styles?', options: ['class', 'styles', 'style'], answer: 2 },
      { text: 'Which is the correct CSS syntax?', options: ['body {color: black;}', '{body:color=black;}', 'body:color=black;'], answer: 0 },
      { text: 'How do you insert a comment in a CSS file?', options: ['// this is a comment', '/* this is a comment */', "' this is a comment"], answer: 1 }
    ],
    t4: [
      { text: 'Which property is used to change the background color?', options: ['color', 'bgcolor', 'background-color'], answer: 2 },
      { text: 'How do you add a background color for all <h1> elements?', options: ['h1.all {background-color:#FFFFFF;}', 'h1 {background-color:#FFFFFF;}', 'all.h1 {background-color:#FFFFFF;}'], answer: 1 },
      { text: 'Which CSS property is used to change the text color of an element?', options: ['fgcolor', 'text-color', 'color'], answer: 2 },
      { text: 'Which CSS property controls the text size?', options: ['font-size', 'text-size', 'font-style'], answer: 0 },
      { text: 'What is the correct CSS syntax for making all the <p> elements bold?', options: ['p {font-weight:bold;}', 'p {text-size:bold;}', '<p style="text-size:bold;">'], answer: 0 }
    ],
    t5: [
      { text: 'Inside which HTML element do we put the JavaScript?', options: ['<script>', '<js>', '<javascript>'], answer: 0 },
      { text: 'What is the correct JavaScript syntax to change the content of the HTML element <p id="demo">?', options: ['document.getElement("p").innerHTML = "Hello World!";', 'document.getElementById("demo").innerHTML = "Hello World!";', '#demo.innerHTML = "Hello World!";'], answer: 1 },
      { text: 'Where is the correct place to insert a JavaScript?', options: ['The <head> section', 'The <body> section', 'Both the <head> and <body> section'], answer: 2 },
      { text: 'What is the correct syntax for referring to an external script called "xxx.js"?', options: ['<script name="xxx.js">', '<script src="xxx.js">', '<script href="xxx.js">'], answer: 1 },
      { text: 'How do you write "Hello World" in an alert box?', options: ['msg("Hello World");', 'alertBox("Hello World");', 'alert("Hello World");'], answer: 2 }
    ],
    t6: [
      { text: 'How do you create a function in JavaScript?', options: ['function myFunction()', 'function:myFunction()', 'function = myFunction()'], answer: 0 },
      { text: 'How do you call a function named "myFunction"?', options: ['call function myFunction()', 'myFunction()', 'call myFunction()'], answer: 1 },
      { text: 'How to write an IF statement in JavaScript?', options: ['if i = 5 then', 'if (i == 5)', 'if i == 5'], answer: 1 },
      { text: 'How to write an IF statement for executing some code if "i" is NOT equal to 5?', options: ['if (i != 5)', 'if (i <> 5)', 'if i =! 5 then'], answer: 0 },
      { text: 'How does a WHILE loop start?', options: ['while i = 1 to 10', 'while (i <= 10)', 'while (i <= 10; i++)'], answer: 1 }
    ]
  },
  mern: {
    t1: [
      { text: 'Which database is used in the MERN stack?', options: ['MySQL', 'PostgreSQL', 'MongoDB'], answer: 2 },
      { text: 'What type of database is MongoDB?', options: ['Relational', 'NoSQL', 'Graph'], answer: 1 },
      { text: 'In MongoDB, data is stored in:', options: ['Tables', 'Collections', 'Files'], answer: 1 },
      { text: 'Which command is used to show all databases in MongoDB?', options: ['show dbs', 'list dbs', 'get dbs'], answer: 0 },
      { text: 'What is a document in MongoDB?', options: ['A row in a table', 'A JSON-like record', 'A database file'], answer: 1 }
    ],
    t2: [
      { text: 'What does ODM stand for?', options: ['Object Document Mapper', 'Object Data Model', 'Object Data Modeling'], answer: 0 },
      { text: 'Which library is an ODM for MongoDB?', options: ['Mongoose', 'Sequelize', 'Prisma'], answer: 0 },
      { text: 'How do you define a schema in Mongoose?', options: ['new Schema({...})', 'mongoose.define({...})', 'create.schema({...})'], answer: 0 },
      { text: 'Mongoose models provide which functionality?', options: ['Database connection only', 'CRUD operations', 'HTML rendering'], answer: 1 },
      { text: 'Which method is used to find a single document by its ID in Mongoose?', options: ['findById()', 'getById()', 'findDoc()'], answer: 0 }
    ],
    t3: [
      { text: 'Express.js runs on top of which environment?', options: ['Browser', 'Node.js', 'Apache'], answer: 1 },
      { text: 'What does REST stand for?', options: ['Representational State Transfer', 'REal STate', 'Registry for State Transfer'], answer: 0 },
      { text: 'Which method is used to handle GET requests in Express?', options: ['app.get()', 'app.post()', 'app.put()'], answer: 0 },
      { text: 'How do you access URL parameters in Express?', options: ['req.params', 'req.query', 'req.body'], answer: 0 },
      { text: 'Middleware in Express has access to:', options: ['Request object', 'Response object', 'Both Request and Response objects'], answer: 2 }
    ]
  },
  uiux: {
    t1: [
      { text: 'What does UX stand for?', options: ['User Experience', 'User Execution', 'Unified Exchange'], answer: 0 },
      { text: 'Which is a primary color in the RGB model?', options: ['Yellow', 'Red', 'Cyan'], answer: 1 },
      { text: 'What is the additive color model used for digital displays?', options: ['CMYK', 'RGB', 'RYB'], answer: 1 },
      { text: 'Which principle is vital for accessible design?', options: ['Complexity', 'Contrast', 'Opacity'], answer: 1 },
      { text: 'What is the core of great design?', options: ['Coding skills', 'User empathy', 'Expensive tools'], answer: 1 }
    ],
    t2: [
      { text: 'Typography involves...', options: ['Database design', 'Arranging type to make text legible', 'Writing code'], answer: 1 },
      { text: 'Which tool is commonly used for UI prototyping?', options: ['Figma', 'Visual Studio', 'Eclipse'], answer: 0 },
      { text: 'Which font type is often preferred for digital screens?', options: ['Serif', 'Sans-serif', 'Script'], answer: 1 },
      { text: 'What helps users navigate content through visual importance?', options: ['Hierarchy', 'Opacity', 'Saturation'], answer: 0 },
      { text: 'What is another term for line spacing in typography?', options: ['Kerning', 'Leading', 'Tracking'], answer: 1 }
    ]
  },
  python: {
    t1: [
      { text: 'Which keyword is used to define a function in Python?', options: ['func', 'def', 'function'], answer: 1 },
      { text: 'What is the output of print(2 ** 3)?', options: ['6', '8', '9'], answer: 1 },
      { text: 'Which data structure is mutable in Python?', options: ['Tuple', 'String', 'List'], answer: 2 },
      { text: 'How do you start a for loop in Python?', options: ['for i in range(5):', 'for (i=0; i<5; i++)', 'for i to 5'], answer: 0 },
      { text: 'What is used to define code blocks in Python?', options: ['Semicolons', 'Curly braces', 'Indentation'], answer: 2 }
    ],
    t2: [
      { text: 'Which of these is a valid dictionary definition?', options: ['{"key": "value"}', '["key", "value"]', '("key", "value")'], answer: 0 },
      { text: 'Which statement is used for conditional logic?', options: ['if/elif/else', 'switch/case', 'do/while'], answer: 0 },
      { text: 'What kind of language is Python?', options: ['Compiled', 'Interpreted', 'Low-level'], answer: 1 },
      { text: 'How do you write a single-line comment in Python?', options: ['// comment', '/* comment */', '# comment'], answer: 2 },
      { text: 'Which function generates a sequence of numbers?', options: ['generate()', 'sequence()', 'range()'], answer: 2 }
    ]
  },
  java: {
    t1: [
      { text: 'Which keyword is used to inherit a class in Java?', options: ['implements', 'extends', 'inherits'], answer: 1 },
      { text: 'What is OOP?', options: ['Object-Oriented Programming', 'Out Of Process', 'Only Object Programming'], answer: 0 },
      { text: 'What is the entry point of a Java application?', options: ['start()', 'main()', 'init()'], answer: 1 },
      { text: 'Classes serve as a ______ for creating objects.', options: ['Container', 'Blueprint', 'Variable'], answer: 1 },
      { text: 'Java is which type of language?', options: ['Interpreted only', 'Compiled and class-based', 'Scripting'], answer: 1 }
    ],
    t2: [
      { text: 'What is the size of an int variable in Java?', options: ['16 bit', '32 bit', '64 bit'], answer: 1 },
      { text: 'Which collection does not allow duplicates?', options: ['List', 'Set', 'Map'], answer: 1 },
      { text: 'How do you store data in key-value pairs in Java?', options: ['List', 'Set', 'Map'], answer: 2 },
      { text: 'Which package contains the Java Collections Framework?', options: ['java.lang', 'java.util', 'java.io'], answer: 1 },
      { text: 'In Java, "String" is a:', options: ['Primitive type', 'Object', 'Function'], answer: 1 }
    ]
  },
  default: [
    { text: 'What does CPU stand for?', options: ['Central Process Unit', 'Central Processing Unit', 'Computer Personal Unit'], answer: 1 },
  ]
};

const Quiz = () => {
  const { settings } = useContext(SettingsContext);
  const isLight = settings.theme === 'light';
  
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [startTime, setStartTime] = useState(null);
  const [result, setResult] = useState(null);
  const [isReading, setIsReading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleReadQuestion = () => {
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      setIsReading(false);
      return;
    }

    const currentQuestion = QUESTIONS[currentQ];
    const labels = ['A', 'B', 'C', 'D', 'E'];
    const optionsText = currentQuestion.options.map((opt, i) => `Option ${labels[i]}: ${opt}`).join('. ');
    const textToSpeak = `Question ${currentQ + 1}: ${currentQuestion.text}. ${optionsText}`;
    
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.onstart = () => setIsReading(true);
    utterance.onend = () => setIsReading(false);
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    // Stop reading if question changes
    window.speechSynthesis.cancel();
    setIsReading(false);
  }, [currentQ]);

  const queryParams = new URLSearchParams(location.search);
  const courseId = queryParams.get('course') || 'default';
  const topicId = queryParams.get('topic') || null;

  let QUESTIONS = courseQuestions['default'];
  if (courseQuestions[courseId]) {
    if (topicId && courseQuestions[courseId][topicId]) {
      QUESTIONS = courseQuestions[courseId][topicId];
    } else {
      // If course is found but no topic or invalid topic, use first available topic
      const firstTopic = Object.keys(courseQuestions[courseId])[0];
      QUESTIONS = courseQuestions[courseId][firstTopic] || courseQuestions['default'];
    }
  }

  useEffect(() => {
    setStartTime(Date.now());
  }, []);

  const startVoiceRecognition = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support Speech Recognition.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.start();

    recognition.onresult = (event) => {
      const speechResult = event.results[0][0].transcript.toLowerCase();
      alert(`You said: "${speechResult}"`);
      const q = QUESTIONS[currentQ];

      // Check for "option X" pattern (numeric)
      const optionMatch = speechResult.match(/option\s*(\d+)/i);
      if (optionMatch) {
        const optionNum = parseInt(optionMatch[1]);
        if (optionNum >= 1 && optionNum <= q.options.length) {
          handleSelect(optionNum - 1);
          return;
        }
      }

      // Check for "option A/B/C/D" pattern
      const letterLabels = ['a', 'b', 'c', 'd', 'e'];
      const letterMatch = speechResult.match(/option\s*([a-e])/i) || speechResult.match(/^([a-e])$/i);
      if (letterMatch) {
        const letter = letterMatch[1].toLowerCase();
        const letterIdx = letterLabels.indexOf(letter);
        if (letterIdx !== -1 && letterIdx < q.options.length) {
          handleSelect(letterIdx);
          return;
        }
      }

      // Check for numeric words or numbers alone
      const numWords = { 'one': 0, 'two': 1, 'three': 2, 'four': 3, 'five': 4 };
      if (numWords[speechResult] !== undefined) {
        handleSelect(numWords[speechResult]);
        return;
      }
      
      const soloNum = parseInt(speechResult);
      if (!isNaN(soloNum) && soloNum >= 1 && soloNum <= q.options.length) {
        handleSelect(soloNum - 1);
        return;
      }

      // Fallback to text matching
      const matchIdx = q.options.findIndex(opt => 
        opt.toLowerCase().includes(speechResult) || speechResult.includes(opt.toLowerCase())
      );
      
      if (matchIdx !== -1) {
        handleSelect(matchIdx);
      } else {
        alert("Could not match your answer. Try saying 'Option A', 'Option 1', or the answer text.");
      }
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error', event.error);
    };
  };

  const handleSelect = (idx) => {
    setAnswers({ ...answers, [currentQ]: idx });
  };

  const nextQuestion = () => {
    if (currentQ < QUESTIONS.length - 1) {
      setCurrentQ(currentQ + 1);
    }
  };

  const handleSubmit = async () => {
    const timeTaken = Math.floor((Date.now() - startTime) / 1000);
    let correct = 0;
    QUESTIONS.forEach((q, i) => {
      if (answers[i] === q.answer) correct++;
    });

    const score = (correct / QUESTIONS.length) * 100;
    const user = JSON.parse(localStorage.getItem('user'));

    try {
      const response = await axios.post('https://learnsense-backend.onrender.com/api/quiz/submit', {
        userId: user?.id || 'guest',
        score,
        totalQuestions: QUESTIONS.length,
        timeTaken,
        correctAnswers: correct,
        incorrectAnswers: QUESTIONS.length - correct,
        topic: `${courseId}_${topicId || 'default'}`
      });

      // Update local storage with the latest user data from backend
      if (response.data.user) {
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }

      setResult({
        score,
        correct,
        total: QUESTIONS.length,
        insights: response.data.quiz.aiInsights
      });
    } catch (err) {
      console.error(err);
      alert('Error submitting quiz');
    }
  };

  const q = QUESTIONS[currentQ];

  if (result) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <div className="glass-card" style={{ 
          padding: '4rem', 
          width: '600px', 
          textAlign: 'center'
        }}>
          <div style={{ 
            width: '120px', height: '120px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', 
            display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem auto',
            border: '4px solid #fff', boxShadow: 'var(--shadow)'
          }}>
            <h2 style={{ color: 'var(--secondary)', margin: 0, fontSize: '2.5rem', fontWeight: '850' }}>{Math.round(result.score)}%</h2>
          </div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '850', color: 'var(--text-main)', marginBottom: '0.5rem' }}>Quiz Completed!</h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '3rem', fontWeight: '500' }}>
            Excellent work! You answered {result.correct} out of {result.total} questions correctly.
          </p>

          <div style={{ 
            background: 'var(--bg-main)', padding: '2rem', borderRadius: '20px', 
            textAlign: 'left', marginBottom: '3rem', borderLeft: '5px solid var(--secondary)'
          }}>
            <h3 style={{ fontSize: '1rem', fontWeight: '800', color: 'var(--secondary)', margin: '0 0 1rem 0', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Brain size={18} /> AI Analysis
            </h3>
            <p style={{ margin: 0, color: 'var(--text-main)', lineHeight: '1.7', fontWeight: '500' }}>{result.insights?.trend || "Great effort! Keep practicing to improve your score."}</p>
          </div>

          <button 
            onClick={() => navigate(`/courses/${courseId}?completed=${topicId}`)}
            className="primary-button"
            style={{ width: '100%', padding: '1.2rem', fontSize: '1.1rem' }}
          >
            Continue Learning
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
      <div className="glass-card" style={{ 
        padding: '4rem', 
        width: '800px',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
           <div>
             <span style={{ fontSize: '0.85rem', fontWeight: '800', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Assessment</span>
             <h2 style={{ color: 'var(--text-main)', margin: 0, fontSize: '1.25rem', fontWeight: '800' }}>Question {currentQ + 1} of {QUESTIONS.length}</h2>
           </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              onClick={handleReadQuestion} 
              style={{ 
                background: isReading ? 'rgba(245, 158, 11, 0.1)' : 'var(--bg-main)', 
                border: isReading ? '1px solid #f59e0b' : '1px solid var(--border)',
                color: isReading ? '#f59e0b' : 'var(--text-muted)',
                padding: '0.7rem 1.2rem',
                borderRadius: '12px',
                fontWeight: '700',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                fontSize: '0.9rem'
              }} 
            >
              {isReading ? <Square size={16} fill="#f59e0b" /> : <Volume2 size={18} />} 
              {isReading ? 'Stop' : 'Read Out'}
            </button>
            <button 
              onClick={startVoiceRecognition} 
              style={{ 
                background: 'var(--bg-main)', 
                border: '1px solid var(--border)',
                color: 'var(--primary)',
                padding: '0.7rem 1.2rem',
                borderRadius: '12px',
                fontWeight: '700',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                fontSize: '0.9rem'
              }}
            >
              <Mic size={18} /> Voice Answer
            </button>
          </div>
        </div>

        <p style={{ fontSize: '1.75rem', marginBottom: '3.5rem', color: 'var(--text-main)', fontWeight: '800', lineHeight: '1.4', letterSpacing: '-0.02em' }}>{q.text}</p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginBottom: '3.5rem' }}>
          {q.options.map((opt, idx) => {
            const isSelected = answers[currentQ] === idx;
            const label = ['A', 'B', 'C', 'D', 'E'][idx];
            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                style={{
                  padding: '1.5rem',
                  borderRadius: '16px',
                  border: isSelected ? '2px solid var(--primary)' : '1px solid var(--border)',
                  background: isSelected ? 'rgba(79, 70, 229, 0.05)' : 'var(--bg-card)',
                  color: 'var(--text-main)',
                  fontSize: '1.1rem',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.2rem',
                  fontWeight: isSelected ? '700' : '500'
                }}
              >
                <span style={{ 
                  width: '36px', 
                  height: '36px', 
                  borderRadius: '12px', 
                  background: isSelected ? 'var(--primary)' : 'var(--bg-main)',
                  color: isSelected ? '#fff' : 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1rem',
                  fontWeight: '800'
                }}>
                  {label}
                </span>
                {opt}
                {isSelected && <CheckCircle2 size={22} color="var(--primary)" style={{ marginLeft: 'auto' }} />}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button 
            onClick={() => navigate(`/courses/${courseId}`)} 
            style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <ChevronLeft size={20} /> Quit Quiz
          </button>
          
          <div style={{ display: 'flex', gap: '1rem' }}>
            {currentQ < QUESTIONS.length - 1 ? (
              <button 
                onClick={nextQuestion} 
                className="primary-button"
                disabled={answers[currentQ] === undefined}
                style={{ opacity: answers[currentQ] === undefined ? 0.5 : 1 }}
              >
                Next Question
              </button>
            ) : (
              <button 
                onClick={handleSubmit} 
                className="primary-button"
                disabled={answers[currentQ] === undefined}
                style={{ opacity: answers[currentQ] === undefined ? 0.5 : 1 }}
              >
                Submit Assessment
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
