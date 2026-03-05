import { ShoppingCart, Star } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addItem, cart } = useCart();
  const inCart = cart.some((i) => i.id === product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden flex flex-col"
    >
      <div className="h-48 overflow-hidden bg-white/5">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs text-primary font-medium mb-1">{product.category}</span>
        <h3 className="font-semibold text-white text-lg leading-tight">{product.name}</h3>
        <p className="text-slate-400 text-sm mt-1 flex-1">{product.description}</p>
        <div className="flex items-center gap-1 mt-2">
          <Star size={14} className="fill-yellow-400 text-yellow-400" />
          <span className="text-yellow-400 text-sm font-medium">{product.rating}</span>
        </div>
        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-bold text-white">${product.price}</span>
          <button
            onClick={() => addItem(product)}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              inCart
                ? "bg-green-600/20 text-green-400 border border-green-600/30"
                : "bg-primary hover:bg-indigo-500 text-white"
            }`}
          >
            <ShoppingCart size={16} />
            {inCart ? "Added" : "Add to Cart"}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;