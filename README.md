PRO1001 Frontend Essentials  
FRAM – Sustainable Food Delivery Webshop

---

## Project Description

This project is a frontend prototype for **FRAM**, a sustainable food delivery service in Norway that connects customers with fresh products from local partner farms. The goal of the project was to implement a responsive, accessible, and modern web solution based on a provided Figma design, while demonstrating key frontend development skills.

The application allows users to:
- Navigate a landing page introducing the service
- Browse a selection of seasonal products
- View partner farm locations on an interactive map
- Contact the service through a validated contact form
- Interact with a chatbot interface intended for customer support

The solution focuses on usability, mobile-first design, semantic HTML, and third-party API integration. While the chatbot UI is implemented, full AI functionality depends on OpenAI API configuration and is documented as a known limitation.

---

## Setup & Installation

### Prerequisites
- **Node.js** (v18 or newer recommended)
- **npm** (included with Node.js)

### Optional: OpenAI API Key
The project includes a chatbot interface designed to connect to the OpenAI API through a small backend proxy.

To enable this:
1. Create a `.env` file in the project root
2. Add your OpenAI API key:
   ```env
   OPENAI_API_KEY=your_api_key_here

The .env file is intentionally not included in the repository for security reasons.

⸻

How to Run Locally
	1.	Install project dependencies:

npm install


	2.	Start the development server:

npm run dev


	3.	Open the URL shown in the terminal (usually http://localhost:5173) in your browser.

The application runs entirely in the browser and does not require deployment.

⸻

Known Limitations
	•	Some landing page sections from the Figma design, such as “This is how it works” and “Stay updated”, are not fully implemented due to time constraints.
	•	The chatbot interface includes loading and error handling states, but full AI responses may require additional backend configuration and API quota/model access.
	•	The project does not include a persistent cart or checkout system.
	•	All product and farm data is loaded from static JSON files rather than a database.

⸻

Future Improvements
	•	Complete all remaining landing page sections to fully match the Figma design
	•	Improve chatbot reliability and extend AI functionality
	•	Add persistent cart state and checkout flow
	•	Introduce user accounts and authentication
	•	Enhance animations and transitions for improved user experience
	•	Add automated testing for core components and pages