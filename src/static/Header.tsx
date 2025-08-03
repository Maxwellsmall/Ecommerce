import { FaCartShopping } from "react-icons/fa6";
import { Link } from "react-router-dom";

type HeaderProps = {
  cartCount: number;
};

const Header: React.FC<HeaderProps> = ({ cartCount }) => {
  return (
    <div className="w-full h-[80px] bg-white sticky top-0 border-2 border-gray-700 flex justify-center items-center">
      <div className="w-[90%] flex justify-between items-center h-[80px]">
        <div className="w-[150px] h-[80px] flex justify-center items-center font-bold text-[30px] font-serif">
          Shopify
        </div>
        <div className="flex w-[380px] items-center justify-between">
          <nav className="flex w-[250px]">
            <ul className="flex items-center justify-between w-[300px]">
              <Link to="/">
                <li className="cursor-pointer">Home</li>
              </Link>
              <li>About</li>
              <li>Contact</li>
            </ul>
          </nav>
          <div className="relative">
            <Link to="/cart">
              <FaCartShopping className="text-[20px]" />
            </Link>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full px-2 text-xs">
                {cartCount}
              </span>
            )}
          </div>
          <button className="py-2 px-3 rounded-md text-white bg-red-500">
            Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
