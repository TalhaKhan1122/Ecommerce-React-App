import { Link } from "react-router-dom";
import "./Banner.css";
interface DataProp {
  title: string;
}
const Banner = (props: DataProp) => {
  const data: string = props.title;
  return (
    <>
      <div className="banner">
        <h1>{data}</h1>
        <p className="paragraph-banner" style={{ cursor: "pointer" }}>
          <Link to={"/home"}>Home</Link>
          <span className="span-element">
            <Link to={`/${data}`}>{` > ${data}`}</Link>
          </span>
        </p>
      </div>
    </>
  );
};

export default Banner;
