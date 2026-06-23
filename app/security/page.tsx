import LenisProvider from "../providers/LenisProvider";
import Trust from "./components/trust/trust";
import Features from "./components/features/features";
import Protect from "./components/protect/protect";
import Commitments from "./components/commitments/commitments";
import Practices from "./components/practices/practices";
import { Join } from "../components/join";
const About = () => {
  return (
    <>
      <LenisProvider />
      <div className="overflow-hidden">
        <Trust />
        <Features />
        <Protect />
        <Commitments />
        <Practices />
        <Join type="security" />
      </div>
    </>
  );
};

export default About;
