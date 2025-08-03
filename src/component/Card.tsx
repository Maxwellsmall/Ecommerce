type CardProps = {
  image: string;
  icon?: React.ReactNode;
  buttonContent: string;
  duration: string;
  description: string;
  classname: string;
  weeks?: string;
  title?: string;
  onAddToCart: () => void;
};

const Card: React.FC<CardProps> = ({
  image,
  icon,
  buttonContent,
  duration,
  description,
  weeks,
  title,
  classname,
  onAddToCart,
}) => {
  return (
    <div className={`${classname}`}>
      <div
        className="w-[300px] h-[200px] bg-center bg-cover rounded-t-md"
        style={{ backgroundImage: `url(${image})` }}
      ></div>
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
        <button
          className="py-2 px-10 text-white rounded-md cursor-pointer bg-red-500"
          onClick={onAddToCart}
        >
          {buttonContent}
        </button>
      </div>
    </div>
  );
};

export default Card;
