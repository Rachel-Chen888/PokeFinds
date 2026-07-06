import { Link, useLocation } from "react-router-dom";
import products from "../data/products";
import "../styles/Breadcrumbs.css";

function Breadcrumbs() {
  const location = useLocation();

  const pathnames = location.pathname.split("/").filter((path) => path);

  if (location.pathname === "/") {
    return null;
  }

  return (
    <nav className="breadcrumbs">
      <Link to="/">Home</Link>

      {pathnames.map((path, index) => {
        const routeTo =
            "/" + pathnames.slice(0, index + 1).join("/");

        const isLast =
            index === pathnames.length - 1;

        let displayName;

        if (!isNaN(path)) {
            displayName = "Product Details";
        } else {
            displayName =
            path.charAt(0).toUpperCase() +
            path.slice(1);
        }

        return (
            <span key={routeTo}>
            <span className="breadcrumb-separator">
                /
            </span>

            {isLast ? (
                <span className="breadcrumb-current">
                {displayName}
                </span>
            ) : (
                <Link to={routeTo}>
                {displayName}
                </Link>
            )}
            </span>
        );
      })}
    </nav>
  );
}

export default Breadcrumbs;