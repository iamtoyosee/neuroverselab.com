import gdsc from "../assets/gdsc.png";
import womenTechmakers from "../assets/women-techmakers.png";
import awsBuilders from "../assets/aws-community-builders.png";
import wicys from "../assets/wicys.png";
import colorstack from "../assets/colorstack.png";
import untCyber from "../assets/unt-cybersecurity-club.png";
import navarro from "../assets/nc.png";

// Communities shown in the moving row on the home page.
// To add one: put its logo in src/assets, import it here and add a line.
// Without a `logo`, only the name is shown.
const communities = [
  {
    name: "Google Developer Student Club",
    role: "Founding Lead, Navarro College",
    logo: gdsc,
  },
  { name: "Women Techmakers", role: "Ambassador", logo: womenTechmakers },
  { name: "AWS Community Builders", role: "Community Builder", logo: awsBuilders },
  { name: "Women in Cybersecurity", role: "Member", logo: wicys },
  { name: "ColorStack", role: "Member", logo: colorstack },
  {
    name: "Cybersecurity Club",
    role: "University of North Texas",
    logo: untCyber,
  },
  {
    name: "Computer Science Club",
    role: "Vice President, Navarro College",
    logo: navarro,
  },
];

export default communities;
