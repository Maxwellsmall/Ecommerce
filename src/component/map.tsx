import Card from "../component/Card";
import image1 from "../assets/image1.jpeg";
import image2 from "../assets/2.jpeg";
import image3 from "../assets/3.jpeg";
import image4 from "../assets/4.jpeg";
import image5 from "../assets/5.jpeg";
import image6 from "../assets/6.jpeg";
import image7 from "../assets/7.jpeg";
import image8 from "../assets/8.jpeg";
import image9 from "../assets/9.jpeg";


type Props = {
  onAddToCart: () => void;
};

const Component: React.FC<Props> = ({ onAddToCart }) => {
  const cardData = [
    {
      productId: 1,
      productName: "Water Bottle",
      price: "15.75",
      inStock: "true",
      category: "Home Goods",
      image: image1,
    },
    {
      productId: 2,
      productName: "Water Bottle",
      price: "15.75",
      inStock: "true",
      category: "Home Goods",
      image: image2,
    },
    {
      productId: 3,
      productName: "Water Bottle",
      price: "15.75",
      inStock: "true",
      category: "Home Goods",
      image: image3,
    },
    {
      productId: 4,
      productName: "Water Bottle",
      price: "15.75",
      inStock: "true",
      category: "Home Goods",
      image: image4,
    },
    {
      productId: 5,
      productName: "Water Bottle",
      price: "15.75",
      inStock: "true",
      category: "Home Goods",
      image: image5,
    },
    {
      productId: 6,
      productName: "Water Bottle",
      price: "15.75",
      inStock: "true",
      category: "Home Goods",
      image: image6,
    },
    {
      productId: 7,
      productName: "Water Bottle",
      price: "15.75",
      inStock: "true",
      category: "Home Goods",
      image: image7,
    },
    {
      productId: 8,
      productName: "Water Bottle",
      price: "15.75",
      inStock: "true",
      category: "Home Goods",
      image: image8,
    },
    {
      productId: 9,
      productName: "Water Bottle",
      price: "15.75",
      inStock: "true",
      category: "Home Goods",
      image: image9,
    },
    {
      productId: 10,
      productName: "Water Bottle",
      price: "15.75",
      inStock: "true",
      category: "Home Goods",
      image: image9,
    },
    {
      productId: 11,
      productName: "Water Bottle",
      price: "15.75",
      inStock: "true",
      category: "Home Goods",
      image: image9,
    },
    {
      productId: 12,
      productName: "Water Bottle",
      price: "15.75",
      inStock: "true",
      category: "Home Goods",
      image: image9,
    },
    {
      productId: 13,
      productName: "Water Bottle",
      price: "15.75",
      inStock: "true",
      category: "Home Goods",
      image: image9,
    },
    {
      productId: 14,
      productName: "Water Bottle",
      price: "15.75",
      inStock: "true",
      category: "Home Goods",
      image: image9,
    },
    {
      productId: 15,
      productName: "Water Bottle",
      price: "15.75",
      inStock: "true",
      category: "Home Goods",
      image: image9,
    },
    {
      productId: 16,
      productName: "Water Bottle",
      price: "15.75",
      inStock: "true",
      category: "Home Goods",
      image: image9,
    },
    
  ];

  return (
    <div className="flex flex-wrap w-full items-center bg-gray-200 justify-center py-[20px]">
      {cardData.map((item) => (
        <div key={item.productId} className="m-[15px]">
          <Card
            image={item.image}
            title={item.productName}
            buttonContent="ADD TO CART"
            description={item.category}
            icon="🛒"
            duration={item.price}
            weeks={item.inStock}
            classname="w-[300px] h-[350px] bg-white flex flex-col items-center rounded-md"
            onAddToCart={onAddToCart} 
          />
        </div>
      ))}
    </div>
  );
};

export default Component;
