import { motion } from "motion/react";
import { WA_LINK } from "../data";

export function WhatsAppButton() {
  return (
    <motion.a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="fixed bottom-8 right-6 md:right-8 md:bottom-8 z-[9999] bg-[#25D366] text-white p-3 md:p-4 rounded-full shadow-2xl hover:shadow-xl transition-shadow flex items-center justify-center cursor-pointer"
      aria-label="Contáctanos por WhatsApp"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 md:w-10 md:h-10">
        <path d="M12.004 2C6.476 2 2 6.475 2 12.004c0 1.76.455 3.488 1.326 5.01L2 22l5.127-1.314A9.957 9.957 0 0012.004 22c5.526 0 10-4.475 10-10.004C22 6.475 17.53 2 12.004 2zM12.004 20.312c-1.488 0-2.94-.385-4.22-1.112l-.304-.173-3.136.804.838-3.003-.195-.314A8.257 8.257 0 013.688 12.004c0-4.595 3.742-8.337 8.337-8.337 4.595 0 8.337 3.742 8.337 8.337 0 4.594-3.742 8.336-8.337 8.336H12.004zm4.582-6.25c-.25-.125-1.486-.734-1.716-.818-.23-.084-.397-.125-.565.125-.168.25-.65 8.818-.797.985-.148.167-.297.188-.548.063C12.71 14.354 11.664 13.926 10.74 12.02c-.097-.2-.294-.188-.415-.415-.116-.217 0-.322.125-.447.125-.125.25-.29.375-.436.126-.147.167-.25.25-.417.084-.167.042-.313-.02-.438-.064-.125-.566-1.365-.776-1.87-.204-.492-.41-.426-.565-.434-.144-.008-.31-.01-.476-.01s-.436.064-.666.315c-.23.25-.88.86-.88 2.097 0 1.237.902 2.433 1.028 2.6.126.168 1.77 2.702 4.288 3.793.6.26 1.066.416 1.433.533.603.191 1.15.163 1.58.1.482-.072 1.486-.607 1.696-1.194.21-.588.21-1.092.147-1.194-.063-.105-.23-.168-.48-.293z"/>
      </svg>
    </motion.a>
  );
}
