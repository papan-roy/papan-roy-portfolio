import Strings from "@/constants/strings";
import type { ISocialLinkItem } from "@/interfaces";
import { SiGithub, SiLinkedin, SiGmail } from "react-icons/si";

const socialLinks: ISocialLinkItem[] = [
  {
    name: Strings.github,
    url: Strings.githubLink,
    icon: <SiGithub />,
    text: Strings.githubUsername,
  },
  {
    name: Strings.linkedIn,
    url: Strings.linkedInLink,
    icon: <SiLinkedin className="text-[#0a66c2]" />,
    text: Strings.linkedInUsername,
  },
  {
    name: "Email",
    url: `mailto:${Strings.email}`,
    icon: <SiGmail className="text-[#ea4335]" />,
    text: Strings.email,
  },
];

export default socialLinks;
