// // import React, { useState } from "react";
// // import { motion } from "framer-motion";
// // import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

// // const Contact: React.FC = () => {
// //   const [formData, setFormData] = useState({
// //     name: "",
// //     email: "",
// //     message: "",
// //   });

// //   const handleChange = (
// //     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
// //   ) => {
// //     setFormData({ ...formData, [e.target.name]: e.target.value });
// //   };

// //   const handleSubmit = (e: React.FormEvent) => {
// //     e.preventDefault();
// //     console.log("Form submitted:", formData);
// //     alert("Thank you for your message, Naomi! 💌");
// //     setFormData({ name: "", email: "", message: "" });
// //   };

// //   return (
// //     <section
// //       id="contact"
// //       className="bg-gray-100 py-16 md:py-24 flex flex-col items-center"
// //     >
// //       <div className="max-w-3xl w-full px-6 md:px-10">
// //         <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-8">
// //           Contact Me
// //         </h2>
// //         <p className="text-center text-gray-600 mb-10">
// //           Have a question, job offer, or just want to say hi? Feel free to reach
// //           out using the form below 👇
// //         </p>

// //         {/* Contact Form */}
// //         <form
// //           onSubmit={handleSubmit}
// //           className="bg-white shadow-md rounded-2xl p-8 space-y-6"
// //         >
// //           <div>
// //             <label
// //               htmlFor="name"
// //               className="block text-gray-700 font-medium mb-2"
// //             >
// //               Name
// //             </label>
// //             <input
// //               type="text"
// //               name="name"
// //               id="name"
// //               value={formData.name}
// //               onChange={handleChange}
// //               required
// //               className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
// //               placeholder="Your name"
// //             />
// //           </div>

// //           <div>
// //             <label
// //               htmlFor="email"
// //               className="block text-gray-700 font-medium mb-2"
// //             >
// //               Email
// //             </label>
// //             <input
// //               type="email"
// //               name="email"
// //               id="email"
// //               value={formData.email}
// //               onChange={handleChange}
// //               required
// //               className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
// //               placeholder="your@email.com"
// //             />
// //           </div>

// //           <div>
// //             <label
// //               htmlFor="message"
// //               className="block text-gray-700 font-medium mb-2"
// //             >
// //               Message
// //             </label>
// //             <textarea
// //               name="message"
// //               id="message"
// //               value={formData.message}
// //               onChange={handleChange}
// //               required
// //               rows={5}
// //               className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
// //               placeholder="Write your message here..."
// //             ></textarea>
// //           </div>

// //           <button
// //             type="submit"
// //             className="w-full bg-blue-600 text-white font-semibold py-3 rounded-full hover:bg-blue-700 transition duration-300 shadow-md"
// //           >
// //             Send Message ✉️
// //           </button>
// //         </form>

// //         {/* Contact Info + Animated Social Links */}
// //         <div className="text-center mt-12 text-gray-600">
// //           <h3 className="text-xl font-semibold text-gray-800 mb-4">
// //             Connect with Me
// //           </h3>
// //           <div className="flex justify-center gap-6 text-3xl mb-4">
// //             {[
// //               {
// //                 icon: <FaGithub />,
// //                 link: "https://github.com/Soyinkanaomi",
// //                 color: "#333",
// //               },
// //               {
// //                 icon: <FaLinkedin />,
// //                 link: "https://linkedin.com/in/NaomiSoyinka",
// //                 color: "#0A66C2",
// //               },
// //               {
// //                 icon: <FaEnvelope />,
// //                 link: "mailto:soyinkanaomi@email.com",
// //                 color: "#EA4335",
// //               },
// //               {
// //                 icon: <FaPhoneAlt />,
// //                 link: "tel:+2348123456789",
// //                 color: "#10B981",
// //               },
// //             ].map((social, index) => (
// //               <motion.a
// //                 key={index}
// //                 href={social.link}
// //                 target="_blank"
// //                 rel="noopener noreferrer"
// //                 whileHover={{
// //                   scale: 1.3,
// //                   rotate: 8,
// //                   color: social.color,
// //                   textShadow: "0px 0px 10px rgba(0,0,0,0.2)",
// //                 }}
// //                 transition={{ type: "spring", stiffness: 200 }}
// //                 className="text-gray-700"
// //               >
// //                 {social.icon}
// //               </motion.a>
// //             ))}
// //           </div>

// //           <p>
// //             📧{" "}
// //             <span className="text-blue-600 font-medium">
// //               soyinkanaomi@email.com
// //             </span>
// //           </p>
// //           <p>
// //             📱{" "}
// //             <span className="text-blue-600 font-medium">+234 8064015090</span>
// //           </p>
// //           <p>🌍 Nigeria</p>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // };

// // export default Contact;


// import React from "react";
// import { Mail, Github, Linkedin, Phone } from "lucide-react";

// const Contact: React.FC = () => {
//   return (
//     <section
//       id="contact"
//       className="bg-white py-16 md:py-24 px-6 md:px-12 lg:px-24"
//     >
//       <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
//         Contact Me
//       </h2>

//       <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
//         {/* LEFT SIDE — CONTACT INFO */}
//         <div className="flex flex-col justify-center">
//           <h3 className="text-2xl font-semibold mb-6 text-gray-800">
//             Let’s Connect 🤝
//           </h3>
//           <p className="text-gray-600 mb-8">
//             I’m open to freelance projects, collaborations, or tech discussions.
//             Feel free to reach out through any of the platforms below!
//           </p>

//           <ul className="space-y-5 text-gray-700">
//             <li className="flex items-center gap-4">
//               <Mail className="text-blue-600" size={22} />
//               <a
//                 href="mailto:soyinkanaomi@email"
//                 className="hover:text-blue-600 transition"
//               >
//                 soyinkanaomi@email
//               </a>
//             </li>

//             <li className="flex items-center gap-4">
//               <Github className="text-blue-600" size={22} />
//               <a
//                 href="https://github.com/Soyinkanaomi"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="hover:text-blue-600 transition"
//               >
//                 github.com/Soyinkanaomi
//               </a>
//             </li>

//             <li className="flex items-center gap-4">
//               <Linkedin className="text-blue-600" size={22} />
//               <a
//                 href="https://linkedin.com/in/NaomiSoyinka"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="hover:text-blue-600 transition"
//               >
//                 linkedin.com/NaomiSoyinka
//               </a>
//             </li>

//             <li className="flex items-center gap-4">
//               <Phone className="text-blue-600" size={22} />
//               <span>+234 8064015090</span>
//             </li>
//           </ul>
//         </div>

//         {/* RIGHT SIDE — CONTACT FORM */}
//         <form className="bg-gray-50 shadow-md rounded-2xl p-8 space-y-6">
//           <div>
//             <label className="block text-gray-700 font-medium mb-2">Name</label>
//             <input
//               type="text"
//               placeholder="Your Name"
//               className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
//             />
//           </div>

//           <div>
//             <label className="block text-gray-700 font-medium mb-2">
//               Email
//             </label>
//             <input
//               type="email"
//               placeholder="Your Email"
//               className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
//             />
//           </div>

//           <div>
//             <label className="block text-gray-700 font-medium mb-2">
//               Message
//             </label>
//             <textarea
//               placeholder="Write your message..."
//               rows={5}
//               className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
//             ></textarea>
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition"
//           >
//             Send Message
//           </button>
//         </form>
//       </div>
//     </section>
//   );
// };

// export default Contact;

// import React from "react";
// import { Mail, Github, Linkedin, Phone } from "lucide-react";

// // The state management (useState, handleSubmit) has been removed
// // because Formspree handles the form submission directly.

// const Contact: React.FC = () => {
//   // Replace this placeholder with your unique Formspree URL.
//   const FORMSPREE_ENDPOINT = "https://formspree.io/f/xvgdpkel";

//   return (
//     <section
//       id="contact"
//       className="bg-white py-16 md:py-24 px-6 md:px-12 lg:px-24"
//     >
//       <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
//         Contact Me
//       </h2>

//       <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
//         {/* LEFT SIDE — CONTACT INFO */}
//         <div className="flex flex-col justify-center">
//           <h3 className="text-2xl font-semibold mb-6 text-gray-800">
//             Let’s Connect 🤝
//           </h3>
//           <p className="text-gray-600 mb-8">
//             I’m open to freelance projects, collaborations, or tech discussions.
//             Feel free to reach out through any of the platforms below!
//           </p>

//           <ul className="space-y-5 text-gray-700">
//             <li className="flex items-center gap-4">
//               <Mail className="text-blue-600" size={22} />
//               <a
//                 href="mailto:soyinkanaomi@email.com"
//                 className="hover:text-blue-600 transition"
//               >
//                 soyinkanaomi@email.com
//               </a>
//             </li>

//             <li className="flex items-center gap-4">
//               <Github className="text-blue-600" size={22} />
//               <a
//                 href="https://github.com/Soyinkanaomi"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="hover:text-blue-600 transition"
//               >
//                 github.com/Soyinkanaomi
//               </a>
//             </li>

//             <li className="flex items-center gap-4">
//               <Linkedin className="text-blue-600" size={22} />
//               <a
//                 href="https://linkedin.com/in/NaomiSoyinka"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="hover:text-blue-600 transition"
//               >
//                 linkedin.com/in/NaomiSoyinka
//               </a>
//             </li>

//             <li className="flex items-center gap-4">
//               <Phone className="text-blue-600" size={22} />
//               <span>+234 8064015090</span>
//             </li>
//           </ul>
//         </div>

//         {/* RIGHT SIDE — CONTACT FORM */}
//         <form
//           action={FORMSPREE_ENDPOINT} // ⬅️ Formspree action for submission
//           method="POST" // ⬅️ Required method for sending data
//           className="bg-gray-50 shadow-md rounded-2xl p-8 space-y-6"
//         >
//           {/* Name Field */}
//           <div>
//             <label
//               htmlFor="name"
//               className="block text-gray-700 font-medium mb-2"
//             >
//               Name
//             </label>
//             <input
//               type="text"
//               id="name"
//               name="name" // ⬅️ Name attribute is crucial for Formspree to capture data
//               required
//               placeholder="Your Name"
//               className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
//             />
//           </div>

//           {/* Email Field */}
//           <div>
//             <label
//               htmlFor="email"
//               className="block text-gray-700 font-medium mb-2"
//             >
//               Email
//             </label>
//             <input
//               type="email"
//               id="email"
//               name="_replyto" // ⬅️ Special name for Formspree to set reply-to header
//               required
//               placeholder="Your Email"
//               className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
//             />
//           </div>

//           {/* Message Field */}
//           <div>
//             <label
//               htmlFor="message"
//               className="block text-gray-700 font-medium mb-2"
//             >
//               Message
//             </label>
//             <textarea
//               id="message"
//               name="message" // ⬅️ Name attribute is crucial for Formspree
//               required
//               placeholder="Write your message..."
//               rows={5}
//               className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
//             ></textarea>
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition"
//           >
//             Send Message
//           </button>
//         </form>
//       </div>
//     </section>
//   );
// };

// export default Contact;

// import React from "react";
// import { Mail, Github, Linkedin, Phone } from "lucide-react";

// const Contact: React.FC = () => {
//   const FORMSPREE_ENDPOINT = "https://formspree.io/f/xvgdpkel";

//   return (
//     <section
//       id="contact"
//       className="bg-white py-16 md:py-24 px-6 md:px-12 lg:px-24"
//     >
//       <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
//         Contact Me
//       </h2>

//       <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
//         {/* LEFT SIDE — CONTACT INFO */}
//         <div className="flex flex-col justify-center">
//           <h3 className="text-2xl font-semibold mb-6 text-gray-800">
//             Let’s Connect 🤝
//           </h3>
//           <p className="text-gray-600 mb-8">
//             I’m open to freelance projects, collaborations, or tech discussions.
//             Feel free to reach out through any of the platforms below!
//           </p>

//           <ul className="space-y-5 text-gray-700">
//             <li className="flex items-center gap-4">
//               <Mail className="text-blue-600" size={22} />
//               <a
//                 href="mailto:soyinkanaomi@email.com"
//                 className="hover:text-blue-600 transition"
//               >
//                 soyinkanaomi@email.com
//               </a>
//             </li>

//             <li className="flex items-center gap-4">
//               <Github className="text-blue-600" size={22} />
//               <a
//                 href="https://github.com/Soyinkanaomi"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="hover:text-blue-600 transition"
//               >
//                 github.com/Soyinkanaomi
//               </a>
//             </li>

//             <li className="flex items-center gap-4">
//               <Linkedin className="text-blue-600" size={22} />
//               <a
//                 href="https://linkedin.com/in/NaomiSoyinka"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="hover:text-blue-600 transition"
//               >
//                 linkedin.com/in/NaomiSoyinka
//               </a>
//             </li>

//             <li className="flex items-center gap-4">
//               <Phone className="text-blue-600" size={22} />
//               <span>+234 8064015090</span>
//             </li>
//           </ul>
//         </div>

//         {/* RIGHT SIDE — CONTACT FORM */}
//         <form
//           action={FORMSPREE_ENDPOINT}
//           method="POST"
//           className="bg-gray-50 shadow-lg rounded-2xl p-8 space-y-6 border border-gray-100"
//         >
//           <div>
//             <label
//               htmlFor="name"
//               className="block text-gray-700 font-medium mb-2"
//             >
//               Name
//             </label>
//             <input
//               type="text"
//               id="name"
//               name="name"
//               required
//               placeholder="Your Name"
//               className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
//             />
//           </div>

//           <div>
//             <label
//               htmlFor="email"
//               className="block text-gray-700 font-medium mb-2"
//             >
//               Email
//             </label>
//             <input
//               type="email"
//               id="email"
//               name="_replyto"
//               required
//               placeholder="Your Email"
//               className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
//             />
//           </div>

//           <div>
//             <label
//               htmlFor="message"
//               className="block text-gray-700 font-medium mb-2"
//             >
//               Message
//             </label>
//             <textarea
//               id="message"
//               name="message"
//               required
//               placeholder="Write your message..."
//               rows={5}
//               className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
//             ></textarea>
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition"
//           >
//             Send Message
//           </button>
//         </form>
//       </div>
//     </section>
//   );
// };

// export default Contact;

import React, { useState, useEffect } from "react";
import { Mail, Github, Linkedin, Phone, Loader2 } from "lucide-react";

const Contact: React.FC = () => {
  const FORMSPREE_ENDPOINT = "https://formspree.io/f/xvgdpkel";

  const [status, setStatus] = useState<"success" | "error" | null>(null);
  const [loading, setLoading] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  // Hide message after 5s
  useEffect(() => {
    if (status) {
      setShowMessage(true);
      const timer = setTimeout(() => {
        setShowMessage(false);
        setStatus(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    setLoading(true); // Start spinner

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setLoading(false); // Stop spinner
    }
  };

  return (
    <section
      id="contact"
      className="bg-white py-12 md:py-16 px-6 md:px-12 lg:px-20"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
        Contact Me
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* LEFT SIDE — CONTACT INFO */}
        <div className="flex flex-col justify-center">
          <h3 className="text-2xl font-semibold mb-6 text-gray-800">
            Let’s Connect 🤝
          </h3>
          <p className="text-gray-600 mb-8">
            I’m open to freelance projects, collaborations, or tech discussions.
            Feel free to reach out through any of the platforms below!
          </p>

          <ul className="space-y-5 text-gray-700">
            <li className="flex items-center gap-4">
              <Mail className="text-blue-600" size={22} />
              <a
                href="mailto:soyinkanaomi@gmail.com"
                className="hover:text-blue-600 transition"
              >
                soyinkanaomi@gmail.com
              </a>
            </li>

            <li className="flex items-center gap-4">
              <Github className="text-blue-600" size={22} />
              <a
                href="https://github.com/Soyinkanaomi"
                target="_blank"
                className="hover:text-blue-600 transition"
              >
                github.com/Soyinkanaomi
              </a>
            </li>

            <li className="flex items-center gap-4">
              <Linkedin className="text-blue-600" size={22} />
              <a
                href="https://www.linkedin.com/in/naomi-soyinka-4bab44340"
                target="_blank"
                className="hover:text-blue-600 transition"
              >
                linkedin.com/in/NaomiSoyinka
              </a>
            </li>

            <li className="flex items-center gap-4">
              <Phone className="text-blue-600" size={22} />
              <a
                href="tel:+2348064015090"
                className="hover:text-blue-600 transition"
              >
                +234 806 401 5090
              </a>
            </li>
          </ul>
        </div>

        {/* RIGHT SIDE — CONTACT FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-gray-50 shadow-md rounded-2xl p-8 space-y-6 relative"
        >
          <div>
            <label
              htmlFor="name"
              className="block text-gray-700 font-medium mb-2"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              placeholder="Your Name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-gray-700 font-medium mb-2"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="_replyto"
              required
              placeholder="Your Email"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-gray-700 font-medium mb-2"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              placeholder="Write your message..."
              rows={5}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold py-2 rounded-lg transition ${
              loading ? "opacity-70 cursor-not-allowed" : "hover:bg-blue-700"
            }`}
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Sending...
              </>
            ) : (
              "Send Message"
            )}
          </button>

          {/* ✅ SUCCESS / ❌ ERROR MESSAGE */}
          {showMessage && status === "success" && (
            <p className="text-green-600 font-medium text-center mt-4 animate-fade-out">
              ✅ Message sent successfully!
            </p>
          )}
          {showMessage && status === "error" && (
            <p className="text-red-600 font-medium text-center mt-4 animate-fade-out">
              ❌ Something went wrong. Please try again.
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
