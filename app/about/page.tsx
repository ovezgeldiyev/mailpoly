import React from "react";
import Hero from "./components/hero/hero";
import Benefits from "./components/benefits/benefits";
import { Join } from "../components/join";
import Better from "./components/better/better";
import What from "./components/what/what";
import How from "./components/how/how";
import LenisProvider from "../providers/LenisProvider";
import Inbox from "./components/inbox/inbox";

const About = () => {
  return (
    <>
      <LenisProvider />
      <Hero />
      <Benefits />
      <Inbox />
      <div className="overflow-hidden">
        <What />
        <How />
        <Better />
        <Join type="secondary" />
      </div>
    </>
  );
};

export default About;
