import logo from "../assets/images/logo.png";

export default function Brand({ onClick }) {
  return (
    <a className="brand" href="/" onClick={onClick}>
      <img src={logo} alt="ScaleGrid Tech" />
      <b>Scale<i>Grid</i> Tech</b>
    </a>
  );
}
