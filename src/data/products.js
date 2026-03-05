import iphone17   from "../assets/Apple-iPhone-17-Pro.jpg";
import samsungs26ultra from "../assets/Samsung-S26-Ultra.jpg";
import macbookm5 from "../assets/MacBook-Pro.jpg";
import dell14p from "../assets/Dell-14-Premium.jpg";
import ipadair from "../assets/iPad-Air.jpg";
import airpods3pro from "../assets/AirPods-3-Pro.png";
import applewatch11 from "../assets/Apple-Watch-11.jpg";

export const products = [
  {
    id: 1,
    name: "iPhone 17 Pro Max",
    price: 1199,
    category: "Phones",
    image: iphone17,
    description: "Latest Apple flagship with titanium",
    rating: 4.8,
  },
  {
    id: 2,
    name: "Samsung Galaxy S26 Ultra",
    price: 1299,
    category: "Phones",
    image: samsungs26ultra,
    description: "Powerful Android phone with Galaxy AI features",
    rating: 4.7,
  },
  {
    id: 3,
    name: "MacBook Pro M5",
    price: 3599,
    category: "Laptops",
    image: macbookm5,
    description: "Ultra-thin laptop",
    rating: 4.9,
  },
  {
    id: 4,
    name: "Dell 14 Premium",
    price: 2149,
    category: "Laptops",
    image: dell14p,
    description: "Premium Windows laptop with OLED display",
    rating: 4.6,
  },
  {
    id: 5,
    name: "iPad Air",
    price: 1099,
    category: "Tablets",
    image: ipadair,
    description: "Most powerful iPad with M5 chip",
    rating: 4.8,
  },
  {
    id: 6,
    name: "AirPods Pro 3",
    price: 299,
    category: "Audio",
    image: airpods3pro,
    description: "Active noise cancellation earbuds",
    rating: 4.7,
  },
  {
    id: 7,
    name: "Apple Watch Series 11",
    price: 399,
    category: "Wearables",
    image: applewatch11,
    description: "Advanced health tracking smartwatch",
    rating: 4.7,
  },
];

export const categories = ["All", "Phones", "Laptops", "Tablets", "Audio", "Wearables"];