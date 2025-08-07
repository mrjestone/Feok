import { ShoppingCart } from "lucide-react"; // Import the ShoppingCart icon from lucide-react

const FloatingActionButton = ({ showFAB }) => {
  if (!showFAB) return null;

  return (
    <div className="fixed bottom-32 right-5 p-3 bg-blue-500 rounded-full shadow-lg cursor-pointer">
      {/* Lucide Cart Icon */}
      <ShoppingCart className="w-8 h-8 text-white" />
    </div>
  );
};

export default FloatingActionButton;
