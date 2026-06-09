import React, { useContext, useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { SettingsContext } from '../contexts/SettingsContext';
import { BookOpen, ChevronRight, CheckCircle, Volume2, Square, Play, Pause, ChevronLeft, Bookmark, Share2,Mic, Coffee, Timer } from 'lucide-react';

const courseData = {
  frontend: {
    title: 'Front End Development',
    lessons: [
      {
        id: 'l1',
        title: 'HTML Basics',
        topics: [
          {
            id: 't1',
            title: 'Introduction to HTML',
            theory: 'HTML stands for HyperText Markup Language. It is the standard markup language for creating web pages. It describes the structure of a Web page and consists of a series of elements.\n\nElements tell the browser how to display the content. These include tags like <html>, <head>, <body>, <h1>, and <p>. HTML is not a programming language; it is a markup language used to structure content on the web.\n\nEvery HTML page starts with a <!DOCTYPE html> declaration to inform the browser about the document type. The root element is <html>, and all visible content goes inside the <body> tag.',
            notes: [
              'HTML stands for HyperText Markup Language',
              'The W3C (World Wide Web Consortium) maintains web standards',
              '<h1> is the largest heading tag',
              'The <br> tag is used for a line break',
              'Use the style attribute with background-color to change the body color'
            ]
          },
          {
            id: 't2',
            title: 'HTML Elements and Attributes',
            theory: 'An HTML element is defined by a start tag, some content, and an end tag. For example: <h1>My First Heading</h1>. Some elements, like <br>, are empty elements and do not have an end tag.\n\nAttributes provide additional information about elements. They are always specified in the start tag and usually come in name/value pairs like name="value". For example, the <a> tag uses the "href" attribute to specify the link destination, and the <img> tag uses "src" for the image path and "alt" for alternative text.\n\nGlobal attributes like "id", "class", and "style" can be used on almost any HTML element to identify them or apply specific styling.',
            notes: [
              '<footer> is used to specify a footer for a document',
              'The "alt" attribute provides alternate text for an image',
              'The <a> tag creates hyperlinks using the "href" attribute',
              'The "/" character is used to indicate an end tag',
              'Use <ol> for numbered lists and <ul> for bulleted lists'
            ]
          }
        ]
      },
      {
        id: 'l2',
        title: 'CSS Fundamentals',
        topics: [
          {
            id: 't3',
            title: 'Introduction to CSS',
            theory: 'CSS stands for Cascading Style Sheets. It is used to format the layout of a webpage. With CSS, you can control the color, font, the size of text, the spacing between elements, how elements are positioned and laid out.\n\nCSS saves a lot of work. It can control the layout of multiple web pages all at once. Internal CSS is defined within the <style> element, while external CSS is stored in .css files and linked using the <link> tag.\n\nThe basic syntax of CSS consists of a selector and a declaration block. The selector points to the HTML element you want to style, and the declaration block contains one or more declarations separated by semicolons.',
            notes: [
              'CSS stands for Cascading Style Sheets',
              'The <style> tag is used for internal CSS',
              'The "style" attribute is used for inline CSS',
              'CSS syntax: selector { property: value; }',
              'Use /* comment */ to add comments in CSS'
            ]
          },
          {
            id: 't4',
            title: 'Colors and Backgrounds',
            theory: 'CSS allows you to set colors for text, backgrounds, and borders. You can specify colors using predefined names (e.g., "red"), HEX values (#ff0000), RGB values (rgb(255,0,0)), or HSL values.\n\nThe "background-color" property defines the background color of an element. You can also use "background-image" to set an image as a background, and control its behavior with properties like "background-repeat", "background-size", and "background-position".\n\nOpactiy can be set using the "opacity" property or by using the alpha channel in RGBA or HSLA color formats.',
            notes: [
              'Use "background-color" to change the background of an element',
              'h1 {background-color: #FFFFFF;} styles all <h1> elements',
              'The "color" property changes the text color',
              'The "font-size" property controls the size of the text',
              'Use "font-weight: bold" to make text bold'
            ]
          }
        ]
      },
      {
        id: 'l3',
        title: 'JavaScript Essentials',
        topics: [
          {
            id: 't5',
            title: 'Variables and Data Types',
            theory: 'JavaScript is a versatile programming language that allows you to implement complex features on web pages. Variables are containers for storing data values. In modern JavaScript, we use "let" and "const" to declare variables.\n\nJavaScript has several data types: String (text), Number (integers or decimals), Boolean (true/false), Array (list of values), and Object (key-value pairs). It is a dynamically typed language, meaning the same variable can hold different data types at different times.\n\nOperators like +, -, *, and / are used for arithmetic, while comparison operators like ==, ===, !=, and !== are used for logic.',
            notes: [
              'JavaScript is placed inside <script> elements',
              'document.getElementById("demo").innerHTML is used to change HTML content',
              'Scripts can be placed in <head> or <body>',
              'Use <script src="xxx.js"> for external scripts',
              'alert("message") shows an alert box'
            ]
          },
          {
            id: 't6',
            title: 'Functions and Scope',
            theory: 'A JavaScript function is a block of code designed to perform a particular task. It is executed when "something" invokes it (calls it). Functions are defined using the "function" keyword or arrow function syntax (() => {}).\n\nScope determines the accessibility of variables. Global variables are accessible from anywhere, while local variables are only accessible within the function where they are defined. Block scope (introduced with let and const) ensures variables are limited to the specific block of code where they exist.\n\nJavaScript also supports anonymous functions and callbacks, which are essential for handling asynchronous operations like API calls or user interactions.',
            notes: [
              'Declare functions using the "function" keyword',
              'Call a function using its name followed by parentheses: myFunction()',
              'IF statement syntax: if (condition)',
              'NOT equal comparison: (i != 5)',
              'WHILE loop syntax: while (condition)'
            ]
          }
        ]
      }
    ]
  },
  mern: {
    title: 'MERN Stack',
    lessons: [
      {
        id: 'l1',
        title: 'MongoDB Fundamentals',
        topics: [
          {
            id: 't1',
            title: 'NoSQL Databases',
            theory: 'NoSQL databases are non-tabular and store data differently than relational tables. MongoDB is a document-oriented NoSQL database that stores data in JSON-like documents with flexible schemas.\n\nInstead of rows and columns, MongoDB uses collections and documents. This allows for horizontal scaling and faster development as the schema can evolve over time. It is particularly well-suited for high-volume data storage and real-time applications.\n\nKey operations in MongoDB include find(), insertOne(), updateOne(), and deleteOne(). These are used to manage the data within your collections.',
            notes: [
              'MongoDB is the database in the MERN stack',
              'MongoDB is a NoSQL database',
              'Data is stored in "Collections"',
              'Use "show dbs" to list all databases',
              'Documents are JSON-like records'
            ]
          },
          {
            id: 't2',
            title: 'Mongoose ODM',
            theory: 'Mongoose is an Object Data Modeling (ODM) library for MongoDB and Node.js. It manages relationships between data, provides schema validation, and is used to translate between objects in code and the representation of those objects in MongoDB.\n\nA Mongoose Schema defines the structure of the document, default values, validators, etc. A Model is a wrapper on the Mongoose schema that provides an interface to the database for creating, querying, updating, and deleting records.\n\nMongoose also supports middleware (hooks) like "pre" and "post" save, which allows you to run logic before or after certain database operations.',
            notes: [
              'ODM stands for Object Data Modeling',
              'Mongoose is the primary ODM for MongoDB',
              'new Schema({...}) defines the data structure',
              'Mongoose provides CRUD functionality',
              'findById() is used to get a single document'
            ]
          }
        ]
      },
      {
        id: 'l2',
        title: 'Express and Node.js',
        topics: [
          {
            id: 't3',
            title: 'Building REST APIs',
            theory: 'Express is a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications. It is used to build the backend of the MERN stack.\n\nREST stands for Representational State Transfer. It is an architectural style for designing networked applications. In a RESTful API, resources are identified by URLs, and standard HTTP methods (GET, POST, PUT, DELETE) are used to perform operations on those resources.\n\nMiddleware functions are the core of Express. They have access to the request object (req), the response object (res), and the next middleware function in the application’s request-response cycle. This allows for logging, authentication, and data parsing.',
            notes: [
              'Express runs on Node.js',
              'REST stands for Representational State Transfer',
              'app.get() handles GET requests',
              'Use req.params for URL parameters',
              'Middleware has access to both Request and Response objects'
            ]
          }
        ]
      }
    ]
  },
  uiux: {
    title: 'UI/UX Design',
    lessons: [
      {
        id: 'l1',
        title: 'Design Principles',
        topics: [
          {
            id: 't1',
            title: 'Color Theory',
            theory: 'Color theory is the collection of rules and guidelines which designers use to communicate with users through appealing color schemes and visual interfaces.\n\nColors have emotional impacts and can be used to guide user attention. RGB (Red, Green, Blue) is an additive color model used for digital displays, while CMYK is used for print. Contrast and harmony are key principles for accessible design.',
            notes: [
              'UX stands for User Experience',
              'Red is a primary color in the RGB model',
              'Contrast is vital for accessibility',
              'Color harmony creates visually appealing interfaces',
              'User empathy is the core of great design'
            ]
          },
          {
            id: 't2',
            title: 'Typography',
            theory: 'Typography is the art and technique of arranging type to make written language legible, readable, and appealing when displayed.\n\nIt involves selecting typefaces, point sizes, line lengths, line-spacing, and letter-spacing. Good typography enhances the user experience by making information easy to consume and reinforcing the brand identity.',
            notes: [
              'Typography involves arranging type for legibility',
              'Figma is a popular tool for UI prototyping',
              'Sans-serif fonts are often preferred for digital screens',
              'Hierarchy helps users navigate content',
              'Line spacing (leading) affects readability'
            ]
          }
        ]
      }
    ]
  },
  python: {
    title: 'Python Programming',
    lessons: [
      {
        id: 'l1',
        title: 'Python Basics',
        topics: [
          {
            id: 't1',
            title: 'Variables and Data Structures',
            theory: 'Python supports various data structures such as lists, tuples, dictionaries, and sets. It is dynamically typed, so variables do not need explicit declaration.\n\nLists are mutable sequences, while tuples are immutable. Dictionaries store data in key-value pairs, and sets store unique elements. Python uses indentation to define code blocks, which makes it highly readable.',
            notes: [
              'Use the "def" keyword to define a function',
              '2 ** 3 calculates 2 raised to the power of 3 (Result: 8)',
              'Lists are mutable, meaning they can be changed after creation',
              'Tuples and Strings are immutable',
              'Indentation is mandatory in Python for defining scopes'
            ]
          },
          {
            id: 't2',
            title: 'Control Flow',
            theory: 'Control flow in Python includes if-else statements, for loops, and while loops. Python uses indentation to define code blocks.\n\nThe "range()" function is commonly used with for loops to generate a sequence of numbers. Python also supports "break" and "continue" statements to control loop execution.',
            notes: [
              'Syntax for a for loop: for i in range(5):',
              'Dictionaries are defined using curly braces: {"key": "value"}',
              'Use "if", "elif", and "else" for conditional logic',
              'Python is an interpreted, high-level language',
              'Use "#" for single-line comments'
            ]
          }
        ]
      }
    ]
  },
  java: {
    title: 'Java Programming',
    lessons: [
      {
        id: 'l1',
        title: 'Java Fundamentals',
        topics: [
          {
            id: 't1',
            title: 'Object-Oriented Programming',
            theory: 'Java is heavily based on OOP concepts: Encapsulation, Inheritance, Polymorphism, and Abstraction. Everything in Java revolves around classes and objects.\n\nInheritance allows a class to inherit fields and methods from another class. The "extends" keyword is used for inheritance. Encapsulation involves hiding data by making fields private and providing public getter and setter methods.',
            notes: [
              'Use the "extends" keyword for inheritance',
              'OOP stands for Object-Oriented Programming',
              'Java is a compiled and class-based language',
              'The "public static void main(String[] args)" is the entry point',
              'Classes are blueprints for creating objects'
            ]
          },
          {
            id: 't2',
            title: 'Java Collections',
            theory: 'The Java Collections Framework provides a set of interfaces and classes to implement various data structures and algorithms, like List, Set, and Map.\n\nA "Set" is a collection that cannot contain duplicate elements. An "ArrayList" is a resizable array implementation of the "List" interface.',
            notes: [
              'The size of an "int" in Java is 32 bits',
              'A "Set" collection does not allow duplicates',
              'A "Map" stores data in key-value pairs',
              'Use "import java.util.*" to access collections',
              'Java uses "String" for text, which is an object'
            ]
          }
        ]
      }
    ]
  }
};

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { settings } = useContext(SettingsContext);
  const isLight = settings.theme === 'light';

  const course = courseData[id];

  const [selectedLessonId, setSelectedLessonId] = useState(null);
  const [selectedTopicId, setSelectedTopicId] = useState(null);
  const [completedTopics, setCompletedTopics] = useState([]);
  const [studyTime, setStudyTime] = useState(0);
  const [showBreakModal, setShowBreakModal] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setStudyTime(prev => {
        if (prev + 1 === 1200) { // 20 minutes
          setShowBreakModal(true);
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const resetBreakTimer = () => {
    setStudyTime(0);
    setShowBreakModal(false);
  };
  const location = useLocation();

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    if (userData && userData.completedTopics) {
      setCompletedTopics(userData.completedTopics);
    }

    if (course && course.lessons && course.lessons.length > 0) {
      const queryParams = new URLSearchParams(location.search);
      const justCompletedId = queryParams.get('completed');
      
      if (justCompletedId) {
        let foundCurrent = false;
        let nextTopic = null;
        let nextLessonId = null;

        for (const lesson of course.lessons) {
          for (const topic of lesson.topics) {
            if (foundCurrent) {
              nextTopic = topic;
              nextLessonId = lesson.id;
              break;
            }
            if (topic.id === justCompletedId) {
              foundCurrent = true;
            }
          }
          if (nextTopic) break;
        }

        if (nextTopic) {
          setSelectedLessonId(nextLessonId);
          setSelectedTopicId(nextTopic.id);
        } else {
          setSelectedLessonId(course.lessons[0].id);
          setSelectedTopicId(course.lessons[0].topics[0].id);
        }
      } else {
        setSelectedLessonId(course.lessons[0].id);
        if (course.lessons[0].topics && course.lessons[0].topics.length > 0) {
          setSelectedTopicId(course.lessons[0].topics[0].id);
        }
      }
    }
  }, [course, location.search]);

  if (!course) {
    return <div style={{ color: 'var(--text-main)', maxWidth: '1200px', margin: '0 auto', textAlign: 'center', padding: '5rem' }}>Course not found!</div>;
  }

  const selectedLesson = course.lessons?.find(l => l.id === selectedLessonId);
  const selectedTopic = selectedLesson?.topics?.find(t => t.id === selectedTopicId);

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const handleSpeech = () => {
    if (window.speechSynthesis.speaking && !isPaused) {
      window.speechSynthesis.pause();
      setIsPaused(true);
      return;
    }

    if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
      return;
    }

    const textToSpeak = `${selectedTopic.title}. ${selectedTopic.theory}. Key study points: ${selectedTopic.notes.join('. ')}`;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeech = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
  };

  useEffect(() => {
    // Stop speaking if topic changes
    stopSpeech();
  }, [selectedTopicId]);

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button 
            onClick={() => navigate('/courses')}
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.9rem', padding: '0.6rem 1rem', borderRadius: '12px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <ChevronLeft size={18} /> Courses
          </button>
          <div>
            <h1 style={{ color: 'var(--text-main)', margin: 0, fontSize: '1.75rem', fontWeight: '800' }}>{course.title}</h1>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button style={{ padding: '0.6rem', borderRadius: '12px', background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}><Bookmark size={20} /></button>
          <button style={{ padding: '0.6rem', borderRadius: '12px', background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}><Share2 size={20} /></button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '2.5rem', flex: 1, minHeight: '70vh' }}>
        {/* Sidebar for Lessons and Topics */}
        <div className="glass-card" style={{ 
          width: '320px', 
          padding: '2rem',
          height: 'fit-content',
          position: 'sticky',
          top: '0'
        }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '800', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--primary)' }}>
            <BookOpen size={20} /> Course Curriculum
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {course.lessons.map(lesson => (
              <div key={lesson.id}>
                <div 
                  onClick={() => {
                    setSelectedLessonId(lesson.id);
                    if (lesson.topics && lesson.topics.length > 0) {
                      setSelectedTopicId(lesson.topics[0].id);
                    }
                  }}
                  style={{
                    fontWeight: '800',
                    fontSize: '0.95rem',
                    color: selectedLessonId === lesson.id ? 'var(--primary)' : 'var(--text-main)',
                    cursor: 'pointer',
                    padding: '0.75rem 1rem',
                    borderRadius: '12px',
                    background: selectedLessonId === lesson.id ? 'var(--bg-main)' : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.5rem',
                    transition: 'all 0.2s'
                  }}
                >
                  {lesson.title}
                  <ChevronRight size={16} style={{ transform: selectedLessonId === lesson.id ? 'rotate(90deg)' : 'none', transition: 'transform 0.3s' }} />
                </div>
                
                {selectedLessonId === lesson.id && (
                  <div style={{ paddingLeft: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                    {lesson.topics.map(topic => (
                      <div 
                        key={topic.id}
                        onClick={() => setSelectedTopicId(topic.id)}
                        style={{
                          fontSize: '0.9rem',
                          color: selectedTopicId === topic.id ? 'var(--secondary)' : 'var(--text-muted)',
                          cursor: 'pointer',
                          padding: '0.6rem 1rem',
                          borderRadius: '10px',
                          background: selectedTopicId === topic.id ? 'rgba(16, 185, 129, 0.05)' : 'transparent',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.8rem',
                          fontWeight: '600',
                          transition: 'all 0.2s'
                        }}
                      >
                        <CheckCircle size={14} color={completedTopics.includes(topic.id) ? 'var(--secondary)' : (selectedTopicId === topic.id ? 'var(--secondary)' : 'var(--border)')} fill={completedTopics.includes(topic.id) ? 'var(--secondary)' : 'transparent'} />
                        {topic.title}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Content Area for Topic Theory & MCQ */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          {selectedTopic ? (
            <>
              <div className="glass-card" style={{ padding: '3.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                  <div>
                    <h2 style={{ fontSize: '2.25rem', fontWeight: '850', color: 'var(--text-main)', margin: 0 }}>
                      {selectedTopic.title}
                    </h2>
                    <span style={{ display: 'inline-block', marginTop: '0.5rem', color: 'var(--text-muted)', fontSize: '1rem', fontWeight: '600' }}>
                      Module: {selectedLesson?.title}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.8rem' }}>
                    <button 
                      onClick={handleSpeech}
                      style={{ 
                        background: isSpeaking && !isPaused ? 'rgba(245, 158, 11, 0.1)' : 'var(--bg-main)', 
                        border: `1px solid ${isSpeaking && !isPaused ? '#f59e0b' : 'var(--border)'}`,
                        color: isSpeaking && !isPaused ? '#f59e0b' : 'var(--text-main)',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '14px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.6rem',
                        fontWeight: '700',
                        fontSize: '0.95rem'
                      }}
                    >
                      {isSpeaking && !isPaused ? <Pause size={20} /> : <Play size={20} />}
                      {isSpeaking && !isPaused ? 'Pause' : (isPaused ? 'Resume' : 'Listen Now')}
                    </button>
                    {isSpeaking && (
                      <button 
                        onClick={stopSpeech}
                        style={{ background: '#fee2e2', border: '1px solid #fca5a5', color: '#ef4444', padding: '0.75rem', borderRadius: '14px', cursor: 'pointer' }}
                      >
                        <Square size={20} fill="#ef4444" />
                      </button>
                    )}
                  </div>
                </div>
                
                <div style={{ fontSize: '1.15rem', lineHeight: '1.8', color: 'var(--text-main)', marginBottom: '3.5rem', fontWeight: '500' }}>
                  {selectedTopic.theory.split('\n').map((paragraph, idx) => (
                    <p key={idx} style={{ marginBottom: '1.5rem' }}>{paragraph}</p>
                  ))}
                </div>

                {selectedTopic.notes && (
                  <div style={{ 
                    background: 'var(--bg-main)', 
                    padding: '2.5rem', 
                    borderRadius: '24px', 
                    borderLeft: '6px solid var(--primary)',
                  }}>
                    <h3 style={{ color: 'var(--primary)', marginBottom: '1.2rem', fontSize: '1.3rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                      📝 Key Learning Points
                    </h3>
                    <ul style={{ margin: 0, paddingLeft: '1.5rem', color: 'var(--text-main)', lineHeight: '1.9', fontWeight: '500', fontSize: '1.05rem' }}>
                      {selectedTopic.notes.map((note, idx) => (
                        <li key={idx} style={{ marginBottom: '0.8rem' }}>{note}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div style={{
                background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
                padding: '3rem',
                borderRadius: '30px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                color: '#fff',
                boxShadow: 'var(--shadow-lg)'
              }}>
                <div>
                  <h2 style={{ color: '#fff', margin: '0 0 0.5rem 0', fontSize: '1.75rem', fontWeight: '850' }}>
                    Ready for the Challenge?
                  </h2>
                  <p style={{ color: 'rgba(255,255,255,0.7)', margin: 0, fontSize: '1.1rem', fontWeight: '500' }}>
                    Take the AI-powered MCQ quiz for "{selectedTopic.title}"
                  </p>
                </div>
                <button 
                  onClick={() => navigate(`/quiz?course=${id}&topic=${selectedTopic.id}`)}
                  className="primary-button"
                  style={{
                    padding: '1.2rem 2.5rem',
                    fontSize: '1.1rem',
                    background: '#fff',
                    color: 'var(--primary)',
                    boxShadow: '0 10px 20px rgba(0,0,0,0.2)'
                  }}
                >
                  <Mic size={22} style={{ marginRight: '0.5rem' }} /> Start Quiz
                </button>
              </div>
            </>
          ) : (
            <div className="glass-card" style={{ 
              flex: 1, 
              display: 'flex', 
              flexDirection: 'column',
              alignItems: 'center', 
              justifyContent: 'center',
              background: 'var(--bg-main)', 
              border: '2px dashed var(--border)',
              textAlign: 'center'
            }}>
              <div style={{ width: '80px', height: '80px', background: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', boxShadow: 'var(--shadow-sm)' }}>
                <BookOpen size={32} color="var(--primary)" />
              </div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '800' }}>Select a Topic</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', fontWeight: '500', maxWidth: '300px' }}>Choose a module from the sidebar to begin your learning session.</p>
            </div>
          )}
        </div>
      </div>
      {/* Break Reminder Modal */}
      {showBreakModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '2rem'
        }}>
          <div className="glass-card" style={{ 
            maxWidth: '450px', 
            padding: '3.5rem', 
            textAlign: 'center',
            background: 'var(--bg-card)',
            border: '2px solid var(--primary)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
          }}>
            <div style={{ 
              width: '100px', 
              height: '100px', 
              background: 'rgba(79, 70, 229, 0.1)', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              margin: '0 auto 2rem auto',
              color: 'var(--primary)'
            }}>
              <Coffee size={48} />
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: '850', marginBottom: '1rem', color: 'var(--text-main)' }}>Take a Break!</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2.5rem', lineHeight: '1.6', fontWeight: '500' }}>
              You've been studying hard for 20 minutes. Taking a short 5-minute break helps improve focus and memory retention.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <button 
                onClick={resetBreakTimer}
                className="primary-button"
                style={{ padding: '1.2rem', width: '100%', fontSize: '1.1rem' }}
              >
                Okay, I'll take a break
              </button>
              <button 
                onClick={() => { setShowBreakModal(false); setStudyTime(600); }} // Snooze for 10 min
                style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', fontWeight: '700', fontSize: '1rem' }}
              >
                Snooze for 10 minutes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseDetail;
