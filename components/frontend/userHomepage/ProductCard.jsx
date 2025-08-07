// ProductCard.js
export default function ProductCard({
  image,
  name,
  price,
  description,
  onAddToCart,
}) {
  return (
    <div className="w-full h-full max-w-sm bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 flex flex-col justify-between">
      <img
        className="rounded-t-lg object-cover mb-5 h-48 w-full"
        src={image}
        alt={name}
      />
      <div className="px-5 pb-5 ">
        <h5 className="text-xl mb-5 font-semibold tracking-tight text-gray-900 dark:text-white">
          {name}
        </h5>
        <p className="text-gray-700 dark:text-gray-400">{description}</p>
      </div>
      <div className="px-5 pb-5">
        <div className="flex items-center justify-between">
          <span className="text-3xl font-bold text-gray-900 dark:text-green-500">
            {price}
          </span>
          <button
            onClick={onAddToCart}  // <----- Corrected Line
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}