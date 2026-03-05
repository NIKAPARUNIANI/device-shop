import { Link } from "react-router-dom";
import { ArrowRight, Shield, Truck, Headphones } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  { icon: Truck, title: "Free Shipping"},
  { icon: Shield, title: "Good Warranty"},
  { icon: Headphones, title: "24/7 Support"},
];

const Home = () => {
  return (
    <div className="pt-16">
      <section className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-dark via-slate-900 to-indigo-950">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Device <span className="text-primary">Shop</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl mb-8 max-w-xl mx-auto">
            GeoLab Final Project
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/shop"
              className="flex items-center justify-center gap-2 bg-primary hover:bg-indigo-500 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors"
            >
              Shop Now <ArrowRight size={20} />
            </Link>
            <Link
              to="/register"
              className="flex items-center justify-center gap-2 border border-white/20 hover:bg-white/5 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors"
            >
              Create Account
            </Link>
          </div>
        </motion.div>
      </section>

      <section className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose My Device Shop?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center"
              >
                <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon size={28} className="text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{title}</h3>
                <p className="text-slate-400">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;