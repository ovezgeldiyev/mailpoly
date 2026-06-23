import LenisProvider from "../providers/LenisProvider";

import { Join } from "../components/join";
import Faq from "./components/faq/faq";
import Download from "./components/download/download";
import Help from "./components/help/help";

const About = () => {
  return (
    <>
      <LenisProvider />
      <div className="overflow-hidden">
        <Download />
        <Help />
        <Faq />
        <Join type="contact" />
      </div>
    </>
  );
};

export default About;
