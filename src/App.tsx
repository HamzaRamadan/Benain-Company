// import React, { useEffect } from "react";
// import { useTranslation } from "react-i18next";
// import Navbar from "./components/Navbar";
// import Hero from "./components/Hero";
// import Stats from "./components/Stats";
// import Projects from "./components/Projects";
// import Features from "./components/Features";
// import Guarantees from "./components/Guarantees";
// import Contact from "./components/Contact";
// import Footer from "./components/Footer";

// function App() {
//   const { i18n } = useTranslation();

//   useEffect(() => {
//     document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";
//     document.documentElement.lang = i18n.language;

//     if (i18n.language === "en") {
//       document.body.classList.add("font-sans");
//       document.body.classList.remove("font-cairo");
//     } else {
//       document.body.classList.add("font-cairo");
//       document.body.classList.remove("font-sans");
//     }
//   }, [i18n.language]);

//   return (
//     <div
//       className={`min-h-screen bg-white ${
//         i18n.language === "ar" ? "font-cairo" : "font-sans"
//       }`}
//     >
//       <Navbar />
//       <main>
//         <Hero />
//         <Stats />
//         <Features />
//         <Projects />
//         <Guarantees />
//         <Contact />
//       </main>
//       <Footer />
//     </div>
//   );
// }

// export default App;
