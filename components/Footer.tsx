import { IoMdMail } from "react-icons/io";
import { FaLinkedin } from "react-icons/fa";
import {
  FaSquareXTwitter,
  FaInstagram,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-black/10 py-6 px-4">
      <div
        className="
        flex
        flex-col
        md:flex-row
        items-center
        justify-between
        gap-4
        "
      >
        <div className="text-center md:text-left">
          <p className="text-sm text-black/60">
            © {new Date().getFullYear()} Harsh Raj Minj
          </p>

          <p className="text-xs text-black/40 mt-1">
            Built with Next.js & TypeScript
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="mailto:harshhraj2468@gmail.com"
            className="
            p-2
            rounded-full
            hover:bg-indigo-100
            transition-all
            "
            target="_blank"
          >
            <IoMdMail size={20} />
          </a>

          <a
            href="https://www.linkedin.com/in/harsh-raj-minj-630351380"
            className="
            p-2
            rounded-full
            hover:bg-indigo-100
            transition-all
            "
            target="_blank"
          >
            <FaLinkedin size={20} />
          </a>

          <a
            href="#"
            className="
            p-2
            rounded-full
            hover:bg-indigo-100
            transition-all
            "
            
          >
            <FaSquareXTwitter size={20} />
          </a>

          <a
            href="https://www.instagram.com/harshraj.hrm?igsh=MXJ1bGViNmY2ZTVhNA=="
            className="
            p-2
            rounded-full
            hover:bg-indigo-100
            transition-all
            "
            target="_blank"
          >
            <FaInstagram size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}