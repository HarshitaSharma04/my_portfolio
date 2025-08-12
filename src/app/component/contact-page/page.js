import React from "react";
import { HiOutlineLocationMarker, HiOutlineMail } from "react-icons/hi";
import { FiPhone } from "react-icons/fi";
import { FaLinkedinIn, FaTelegramPlane } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="pt-25 min-h-screen bg-gray-50 flex items-center">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-12 space-y-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Contact Me
        </h2>
        <p className="text-center">Below are the details to reach out to me!</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {/* Address */}
          <div className="flex items-start space-x-4">
            <HiOutlineLocationMarker className="text-yellow-400 text-3xl mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-gray-700">Address</h3>
              <p className="text-gray-600">Haryana, India</p>
            </div>
          </div>

          {/* Contact Number */}
          <div className="flex items-start space-x-4">
            <FiPhone className="text-yellow-400 text-3xl mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-gray-700">Contact Number</h3>
              <p className="text-gray-600">+91 9991065684</p>
            </div>
          </div>

          {/* Email Address */}
          <div className="flex items-start space-x-4">
            <HiOutlineMail className="text-yellow-400 text-3xl mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-gray-700">Email Address</h3>
              <a
                href="mailto:harshitaasharma941@gmail.com"
                className="text-yellow-500 hover:underline"
              >
                harshitaasharma941@gmail.com
              </a>
            </div>
          </div>

          {/* LinkedIn */}
          <div className="flex items-start space-x-4">
            <FaLinkedinIn className="text-yellow-400 text-3xl mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-gray-700">LinkedIn</h3>
              <a
                href="https://www.linkedin.com/in/harshita-sharma-a623ba28a/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-yellow-500 hover:underline"
              >
                Harshita Sharma
              </a>
            </div>
          </div>

          {/* Telegram */}
          <div className="flex items-start space-x-4">
            <FaTelegramPlane className="text-yellow-400 text-3xl mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-gray-700">Telegram</h3>
              <a
                href="https://t.me/HarshitaSharma_05" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-yellow-500 hover:underline"
              >
                @HarshitaSharma_05
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
