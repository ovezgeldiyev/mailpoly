import Image from "next/image";
import bg from "@/assets/images/bgs/secondary.webp";
import error from "@/assets/images/404.webp";
import { CustomButton } from "./components/custom-button";
const NotFound = () => {
  return (
    <div className="notFound">
      <div className="notFound__bg">
        <Image src={bg} alt="bg" />
      </div>
      <div className="auto__container">
        <div className="notFound__inner">
          <div className="notFound__image">
            <Image src={error} alt="404" />
          </div>
          <h3>Page not found</h3>
          <p>Sorry, the page you are looking for doesn't exist.</p>
          <CustomButton title="Take me home" styleType="primary" href="/" />
        </div>
      </div>
    </div>
  );
};

export default NotFound;
