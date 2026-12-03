import "./Banner.css";
const Banner = ({ message }: { message: string | null }) => {
  return (
    <div className="banner">
      <p className="banner__text">{message ?? "Ошибка"}</p>
    </div>
  );
};
export default Banner;
