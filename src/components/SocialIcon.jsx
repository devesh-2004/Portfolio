import {
  Github,
  Linkedin,
  Twitter,
  Mail,
  Code2,
  Terminal,
  Trophy,
} from "lucide-react";

export function SocialIcon({ name, className = "w-5 h-5" }) {
  switch (name) {
    case "GitHub":
      return <Github className={className} />;
    case "LinkedIn":
      return <Linkedin className={className} />;
    case "Twitter":
      return <Twitter className={className} />;
    case "LeetCode":
      return <Code2 className={className} />;
    case "GeeksForGeeks":
      return <Terminal className={className} />;
    case "Codolio":
      return <Trophy className={className} />;
    case "Email":
      return <Mail className={className} />;
    default:
      return null;
  }
}
