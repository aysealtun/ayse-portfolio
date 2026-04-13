# Portfolio 🎨🚀

Created with high-performance modern web technologies, this project offers a deep and dark aesthetic with complex animations, a serverless email system, and a color palette.

**Live Demo:** [https://aysealtun.github.io/ayse-portfolio/](https://aysealtun.github.io/ayse-portfolio/)


## 🌟 Features

*   **Custom Animations:** Advanced text parsing and staggering using **GSAP** & **Framer Motion**. Fluid transitions and deep-space mesh gradients.
*   **Serverless Contact Form:** Fully functional contact system powered by **EmailJS**, routing messages securely without needing a backend server.
*   **Dynamic Projects Showcase:** Autoplaying video previews, neon-glow borders, and direct links to live sites/repositories.
*   **Modern UI/UX Aesthetic:** A custom color palette (Lilac, Powder Pink, Brand Orange) set against a deep `#050505` background.
*   **Responsive & Fast:** Built entirely with React, Vite, and Tailwind CSS.

## 🛠️ Technologies Used

*   **React (Vite):** Fast component rendering and development server.
*   **Tailwind CSS:** Utility-first styling for rapid, highly-customized, responsive UI.
*   **Framer Motion:** Declarative animations for page transitions and staggered reveals.
*   **GSAP (GreenSock):** Professional-grade scroll animations and complex text-span sequencing.
*   **EmailJS:** Secure, template-driven email API handling.
*   **Lucide React:** Beautiful, consistent, and lightweight SVGs.

## 🚀 How to Run Locally

Follow these steps to get the project running on your local machine:

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) (v16+) and `npm` installed.

### 2. Clone and Install
```bash
# Clone the repository
git clone <your-repo-url>

# Navigate into the directory
cd ayse-portfolio

# Install all dependencies
npm install
```

### 3. Environment Variables Setup
You must configure EmailJS for the contact form to work properly.
1. Create a `.env.local` file in the root directory.
2. Add your EmailJS API keys (see `.env.example` for reference):
   ```env
   VITE_EMAILJS_SERVICE_ID="your_service_id"
   VITE_EMAILJS_TEMPLATE_ID="your_template_id"
   VITE_EMAILJS_PUBLIC_KEY="your_public_key"
   ```

### 4. Start Development Server
```bash
npm run dev
```
Navigate to `http://localhost:5173` in your browser.

## 📧 EmailJS Setup Guide (For Forkers)
If you are using this code for your own project:
1. Sign up at [EmailJS](https://www.emailjs.com/).
2. Add an Email Service (e.g., Gmail) and note the **Service ID**.
3. Create an Email Template with variables `{{from_name}}`, `{{from_email}}`, and `{{message}}`. Note the **Template ID**.
4. Retrieve your **Public Key** from the Account -> API Keys section.
5. Place these in your `.env.local` file.

