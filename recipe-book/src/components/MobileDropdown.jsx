// components/MobileDropdown.jsx
import { useState, Children } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const MobileDropdown = ({ navLinks }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => setIsOpen(!isOpen);
  const handleClose = () => setIsOpen(false);

  return (
    <div
      className="md:hidden tooltip  tooltip-bottom relative "
      data-tip="Menu"
    >
      <button onClick={handleToggle} className="focus:outline-none">
        {isOpen ? <FiX size={26} /> : <FiMenu size={26} />}
      </button>

      <div
        className={`absolute  top-12 left-0 w-[30vw] max-w-xs bg-white dark:bg-gray-500  rounded-lg shadow-lg p-4 z-50 transform transition-all duration-300 ease-in-out ${
          isOpen
            ? "opacity-100 scale-100"
            : "opacity-0 scale-95 pointer-events-none"
        }`}
      >
        <div className="flex flex-col space-y-3">
          {Children.map(navLinks.props.children, (child) => (
            <div onClick={handleClose}>{child}</div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MobileDropdown;
