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
  { h: "Simulation data pipelines", d: "Clean, structure and visualize session data from simulators so it is ready for scoring and analysis.", e: "Evidence: data preprocessing, cleaning and visualization on large datasets (+30% processing efficiency), Python and SQL." },
  { h: "Driver-behaviour models", d: "Prediction and classification models on session data, for example to support skill and risk scoring.", e: "Evidence: ML models for prediction and classification during my AI/ML internship." },
  { h: "Time- and space-efficient algorithms", d: "Efficient algorithms for processing streams of telemetry so results stay reliable at scale and in real-world conditions.", e: "Evidence: DSA, algorithm design and regular LeetCode practice." },
  { h: "Lane-keeping analysis", d: "Extend my lane detection work to measure lane position and departures, and compare simulator signals with real-world footage.", e: "Evidence: Lane Detection System (OpenCV, about 92% detection accuracy)." },
  { h: "AI feedback for trainees", d: "Turn scores into clear, personalised feedback and training suggestions with LLM and agent workflows.", e: "Evidence: AI Career Pilot (LangGraph) and the AI chatbot I built at SoftSynth." },
  { h: "Backend and dashboards", d: "FastAPI services and React dashboards that present results to instructors, fleets and recruiters.", e: "Evidence: FastAPI, Django and React work on production-style apps." },
];
