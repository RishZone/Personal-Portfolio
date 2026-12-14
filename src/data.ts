export const LINKS = {
  github: "https://github.com/RishZone",
  leetcode: "https://leetcode.com/u/RishabhOnline/",
  linkedin: "https://www.linkedin.com/in/rishabh-choudhary-/",
  x: "https://x.com/Rishabhh2003",
  phone: "+91 8920552758",
  phoneTel: "+918920552758",
  email: "rishabhc394@gmail.com",
  aws: "https://drive.google.com/file/d/1UCcHG-cbYXxdAVTMMIQHkGqdqOtT99Dt/view?usp=drive_link",
  ibm: "https://drive.google.com/file/d/1wVVVIu7OwS7HhJ7IogRg7hukpotUJdkx/view?usp=drive_link",
};
export const skills: [string, string][] = [
  ["Languages", "Python, Java, SQL, JavaScript, HTML"],
  ["Backend and APIs", "FastAPI, Django, Spring Boot, REST APIs, MVC architecture, JWT auth, async API handling"],
  ["AI/ML and GenAI", "Machine learning, deep learning, TensorFlow, PyTorch, Transformers, RAG, LangChain, LangGraph, AI agents, MCP, prompt engineering, FAISS, ChromaDB"],
  ["Databases and fundamentals", "MySQL, PostgreSQL, MongoDB, data modelling, data optimization, OOPs, ER diagrams, DSA, algorithm design"],
  ["Tools and cloud", "Git, Docker, Postman, unit and integration testing, AWS (EC2, S3, SageMaker, Lambda)"],
  ["Analytics", "Microsoft Excel, Power BI"],
  ["Frontend", "React, JavaScript, Tailwind CSS"],
];
export interface Project { n: string; t: string; d: string; f: string[]; demo?: string; repo?: string }
export const projects: Project[] = [
  { n: "WanderOn Company Website", t: "REST APIs", d: "Worked with a team on several WanderOn projects, with the company website as the main one.", f: ["Contributed to the WanderOn website as part of a development team"], demo: "https://wanderon.in/" },
  { n: "AI Career Pilot", t: "Python, FastAPI, LangChain, LangGraph, LLM APIs", d: "An AI career guidance platform that analyzes a user’s skills and goals to suggest career paths, skill gaps and personalized learning roadmaps.", f: ["Multi-step agent workflows with LangGraph and LangChain for resume analysis, job-role matching and tailored recommendations", "FastAPI backend with async REST endpoints", "Prompt-engineered LLM pipelines that return structured, context-aware guidance"], demo: "https://career-pilot-cyan-ten.vercel.app" },
  { n: "Dry Clean Service Platform (DhobiG)", t: "React, FastAPI, MySQL, Razorpay", d: "A full-stack dry cleaning service platform with payments, order tracking and an AI support chatbot.", f: ["Dynamic cart and pricing, Razorpay payments, real-time order status and receipt generation", "Full CRUD with customer filtering, admin controls and JWT authentication", "AI support chatbot agent on a dedicated FastAPI backend using LLM APIs, prompt engineering and async handling"], repo: "https://github.com/RishZone/DhobiG" },
  { n: "Lane Detection System", t: "Python, OpenCV", d: "A computer vision system that detects road lanes in video streams for autonomous vehicle guidance applications.", f: ["Detects road edges in video using computer vision algorithms, with about 92% detection accuracy under varied lighting and road conditions", "Maps road lanes in real time", "Now extending it beyond lane lines: measuring lane position and departures over time so the output can feed driving analysis, not only detection", "Exploring how detection output could be compared with simulator data for driver-assessment use cases"], repo: "https://github.com/RishZone/Lane-Lines-Detection-Python-OpenCV" },
];
export const jobs = [
  { r: "AI Full Stack Developer", c: "SoftSynth Software Solutions · March 2025 – Present", tags: ["FastAPI", "React", "Tailwind CSS", "Spring Boot", "MySQL"], b: ["Built an AI-powered chatbot on a FastAPI service using LLM APIs, prompt engineering and asynchronous request handling for context-aware responses.", "Integrated RESTful APIs to connect frontend and backend following MVC architecture, exposing AI/ML functionality to end users.", "Developed responsive web applications with React, JavaScript and Tailwind CSS.", "Managed backend data operations with Java, Spring Boot, Servlets and MySQL; supported deployment and debugging."] },
{
    r: "AI / ML Intern",
    c: "DB Schenker · During college",
    tags: ["Python", "Machine Learning", "Logistics","Predictive Analytics"],
    b: [
     "Developed machine learning models for shipment forecasting and logistics optimization, achieving 74% prediction accuracy.",
      "Improved model performance by 18% through feature engineering, hyperparameter tuning, and data preprocessing.",
      "Analyzed logistics datasets using Python, Pandas, and SQL, reducing data processing time by 25%.",
      "Built predictive analytics solutions for delivery delay estimation, improving forecasting reliability by 20%.",
    ],
  }];

export const helpIdeas = [
  { h: "Spotting driver hesitation", d: "I see an open chance to add more to your analysis using just video, with no pulse data or extra sensors. I can use my OpenCV and video processing work to detect things like eye movement, hesitation and slow reactions, and keep it fast so it doesn't slow the system down.", e: "I have built real-time video processing with OpenCV in my lane detection project. Happy to explain more on a call." },
  { h: "Driver-behaviour models", d: "I can build models that help score driver skill and risk from session data.", e: "I built prediction and classification models in my internship." },
  { h: "Fast, light algorithms", d: "I can write algorithms that process driver data quickly without using too much memory.", e: "I practice data structures and algorithms regularly on LeetCode." },
  { h: "Spotting driver hesitation", d: "An idea: pick up signs like hesitation or slow reactions from video alone, with no extra sensors, and keep it fast.", e: "I have worked on real-time video processing with OpenCV in my lane detection project. Happy to explain more on a call." },
  { h: "Backend and dashboards", d: "I can build the APIs and dashboards that show results to instructors and fleets.", e: "I work with FastAPI, Django and React." },
];
