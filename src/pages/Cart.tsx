import Header from "../static/Header";
import image1 from "../assets/3.jpeg";
import { useReducer } from "react";
interface State{
    count:number
}

type Action = {type: "Add"} | {type: "Minus"}

const reducer = (state:State, action:Action):State => {
    switch (action.type){
        case "Add":
            return {count: state.count + 1}
            case "Minus":
                return {count: state.count - 1}
                default:
                     throw new Error("Unknown type")
    }
}

const Cart = () => {
    const [state, dispatch] = useReducer(reducer, {count: 0})
  return (
    <>
      <div className="w-full items-center justify-center flex flex-col">
        <Header cartCount={0} />
        <div className="w-[90%] bg-white shadow-2xl rounded-md h-[400px] my-[30px] flex justify-around items-center">
          <div
            className="w-[40%] h-[90%] bg-cover bg-center"
            style={{ backgroundImage: `url(${image1})` }}
          ></div>
          <div className="w-[50%] h-[90%]">
            <h1 className="text-[20px] font-bold ">
              Sman trouser for all seasons
            </h1>
            <p className="text-[20px] font-semibold">
              <span className="line-through">$15</span> $14.55
            </p>
            <div className="w-full flex items-center justify-between h-[70px]">
              <div className="w-[148px] rounded-md items-center justify-center flex">
                <button
                  onClick={() => dispatch({ type: "Minus" })}
                  className="py-[1px] px-4 bg-gray-200 border-0 text-[30px] rounded-bl-md rounded-tl-md"
                >
                  -
                </button>
                <button className="py-[1px] px-4 bg-gray-200 border-0  text-[20px]">
                  {state.count}
                </button>
                <button
                  onClick={() => dispatch({ type: "Add" })}
                  className="py-[1px] px-4 bg-gray-200 border-0 text-[30px] rounded-br-md rounded-tr-md"
                >
                  +
                </button>
              </div>
              <div>
                <button className="py-3 px-[170px] bg-red-500 text-white border-0 rounded-md">
                  ADD TO CART
                </button>
              </div>
            </div>
            <div className="my-2 w-full">
              <h3 className="font-bold text-[20px]">Details:</h3>
              <p className="text-[18px]">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam
                sequi perspiciatis, aspernatur maxime molestias laboriosam in
                facilis pariatur hic deserunt ratione. Similique error rem esse
                quasi tempora placeat, necessitatibus mollitia?
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;
