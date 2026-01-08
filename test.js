import fetch from "node-fetch";

// This will call your local backend API
const fetchBackend = async () => {
  try {
    const res = await fetch("http://localhost:3000/api/hello");
    const data = await res.json();
    console.log(data); // Should print { message: 'Backend is working 🚀' }
  } catch (error) {
    console.error("Error:", error);
  }
};

fetchBackend();
