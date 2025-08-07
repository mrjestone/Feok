// MealsDisplay.js
import ProductCard from "@/components/frontend/userHomepage/ProductCard";
import SpinningModal from "@/components/SpinningModal";

export default function MealsDisplay({ meals, onAddToCart, isLoading }) {
  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[300px]">
        <SpinningModal />
      </div>
    );
  }

  const mealCount = meals.length;

  let containerClasses = "container mx-auto px-4 mt-16 mb-32 flex flex-wrap justify-center gap-16";
  let productCardClasses = "w-full sm:w-1/2 md:w-1/2 lg:w-1/2 xl:w-1/3 flex justify-center flex-shrink-0";

  if (mealCount === 1) {
    productCardClasses = "w-full flex justify-center"; // Take full width for one item, automatically expanding
  } else if (mealCount === 2) {
    productCardClasses = "w-full sm:w-1/2 md:w-1/2 lg:w-1/2 xl:w-1/2 flex justify-between"; // Distribute space for two items
  }

  return (
    <div className={containerClasses}>
      {meals.map((meal) => (
        <div key={meal._id} className={productCardClasses}>
          <ProductCard
            image={meal.imageUrl}
            name={meal.name}
            price={`Tsh ${meal.price}`}
            description={meal.description || ''} //Provide a default value
            onAddToCart={() => onAddToCart({
                mealId: meal._id,
                name: meal.name,
                price: meal.price,
                image: meal.imageUrl // Assuming you want to pass the image URL
              })} // Wrap with a function that passes the meal object
          />
        </div>
      ))}
    </div>
  );
}