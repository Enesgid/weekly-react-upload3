
import logo from "../src/images/my logo.png"; // import the image

function Header() {
  return (
    <div className="header">
      <img src={logo} width={50} alt="my logo" />
      <h1>Enesgid Keep Notes</h1>
    </div>
  );
}

export default Header;
