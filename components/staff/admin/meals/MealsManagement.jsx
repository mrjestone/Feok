"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { ChevronDown, Search } from "lucide-react";
import { CldUploadWidget } from "next-cloudinary";
import SpinningModal from "@/components/SpinningModal";

const cloudPresetName = process.env.NEXT_PUBLIC_CLOUDINARY_PRESET_NAME;

const MealsManagement = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [meals, setMeals] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModal, setIsEditModal] = useState(false); // Distinguish between create and edit
  const [mealToEdit, setMealToEdit] = useState(null); // Meal that is being edited
  const [isLoading, setIsLoading] = useState(false);

  // newMeal holds form inputs and will be pre-populated in edit mode
  const [newMeal, setNewMeal] = useState({
    mealName: "",
    description: "",
    cost: "",
    category: "category1",
    image: null,
  });
  const [newCategory, setNewCategory] = useState("");

  // Fetch all meals from the database on mount
  useEffect(() => {
    const fetchMeals = async () => {
      setIsLoading(true);
      try {
        const res = await axios.get("/api/meals/allMeals");
        const data = res.data;
        if (data.success) {
          const transformedMeals = data.meals.map((meal) => ({
            mealName: meal.name,
            cost: `Tsh ${meal.price}`,
            category: meal.category,
            images: meal.imageUrl ? [meal.imageUrl] : [],
            _id: meal._id,
          }));
          setMeals(transformedMeals);
        } else {
          console.error("Error fetching meals:", data.error);
        }
      } catch (error) {
        console.error("Error fetching meals:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMeals();
  }, []);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setDropdownOpen(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewMeal((prev) => ({ ...prev, [name]: value }));
  };

  const handleCategoryChange = (e) => {
    setNewCategory(e.target.value);
  };

  // Create a new meal via POST
  const handleCreateMeal = async () => {
    const numericPrice = Number(newMeal.cost.replace(/[^0-9.]/g, ""));
    if (isNaN(numericPrice)) {
      alert("Please enter a valid number for cost.");
      return;
    }

    const mealData = {
      name: newMeal.mealName,
      description: newMeal.description,
      price: numericPrice,
      category: newMeal.category,
      imageUrl: newMeal.image,
    };

    // Close the modal immediately since we're starting the async operation
    setIsModalOpen(false);
    setIsLoading(true);
    try {
      const res = await axios.post("/api/meals/createMeal", mealData, {
        headers: { "Content-Type": "application/json" },
      });
      const data = res.data;
      if (data.meal) {
        const createdMeal = {
          mealName: data.meal.name,
          cost: `Tsh ${data.meal.price}`,
          category: data.meal.category,
          images: data.meal.imageUrl ? [data.meal.imageUrl] : [],
          _id: data.meal._id,
        };
        setMeals((prev) => [...prev, createdMeal]);
      } else {
        console.error("Error creating meal:", data.error);
      }
      setNewMeal({
        mealName: "",
        description: "",
        cost: "",
        category: "category1",
        image: null,
      });
    } catch (error) {
      console.error("Error during meal creation:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Pre-populate form for editing and open the modal
  const handleMealClick = (meal) => {
    setMealToEdit(meal);
    setNewMeal({
      mealName: meal.mealName,
      description: meal.description || "",
      cost: meal.cost.replace("Tsh ", ""),
      category: meal.category,
      image: meal.images[0] || null,
    });
    setIsEditModal(true);
    setIsModalOpen(true);
  };

  // Update the meal via PATCH
  const handleEditMeal = async () => {
    if (!mealToEdit?._id) return;

    const numericPrice = Number(newMeal.cost.replace(/[^0-9.]/g, ""));
    if (isNaN(numericPrice)) {
      alert("Please enter a valid number for cost.");
      return;
    }

    const updatedData = {
      name: newMeal.mealName,
      description: newMeal.description,
      price: numericPrice,
      category: newMeal.category,
      imageUrl: newMeal.image,
    };

    // Close the modal immediately
    setIsModalOpen(false);
    setIsLoading(true);
    try {
      const res = await axios.patch(
        `/api/meals/updateMealById/${mealToEdit._id}`,
        updatedData,
        {
          headers: { "Content-Type": "application/json" },
        }
      );
      const data = res.data;
      if (data.meal) {
        const updatedMeal = {
          mealName: data.meal.name,
          cost: `Tsh ${data.meal.price}`,
          category: data.meal.category,
          images: data.meal.imageUrl ? [data.meal.imageUrl] : [],
          _id: data.meal._id,
        };
        const updatedMeals = meals.map((meal) =>
          meal._id === updatedMeal._id ? updatedMeal : meal
        );
        setMeals(updatedMeals);
      } else {
        console.error("Error updating meal:", data.error);
      }
      setMealToEdit(null);
      setNewMeal({
        mealName: "",
        description: "",
        cost: "",
        category: "category1",
        image: null,
      });
      setIsEditModal(false);
    } catch (error) {
      console.error("Error updating meal:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Delete a meal via DELETE
  const handleDeleteMeal = async (meal) => {
    if (!meal._id) return;
    setIsLoading(true);
    try {
      const res = await axios.delete(`/api/meals/deleteMealById/${meal._id}`);
      const data = res.data;
      if (data.success) {
        const updatedMeals = meals.filter((m) => m._id !== meal._id);
        setMeals(updatedMeals);
      } else {
        console.error("Error deleting meal:", data.error);
      }
    } catch (error) {
      console.error("Error deleting meal:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredMeals = meals
    .filter(
      (meal) =>
        meal.mealName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        meal.cost.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .filter(
      (meal) =>
        selectedCategory === "All" ||
        meal.category.toLowerCase() === selectedCategory.toLowerCase()
    );

  return (
    <div className="container mx-auto p-6">
      {/* Show the spinner modal during any async operation */}
      <SpinningModal isOpen={isLoading} onClose={() => {}} />

      <h1 className="text-2xl font-semibold text-center mb-6">
        Meals Management
      </h1>

      {/* Create New Meal Button */}
      <div className="flex justify-center mb-6">
        <button
          onClick={() => {
            setIsModalOpen(true);
            setIsEditModal(false);
            // Clear form when opening for new meal
            setNewMeal({
              mealName: "",
              description: "",
              cost: "",
              category: "category1",
              image: null,
            });
          }}
          className="px-6 py-3 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition duration-300"
        >
          Create New Meal
        </button>
      </div>

      {/* Modal for creating/editing meal (only render if not loading) */}
      {isModalOpen && !isLoading && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 z-50">
          <div className="bg-gray-700 p-6 rounded-lg shadow-md max-w-md w-full">
            <h2 className="text-xl font-semibold mb-4 text-white">
              {isEditModal ? "Edit Meal" : "Create New Meal"}
            </h2>
            <form>
              <div className="mb-4">
                <label
                  htmlFor="mealName"
                  className="block text-sm font-medium text-gray-200"
                >
                  Meal Name
                </label>
                <input
                  type="text"
                  id="mealName"
                  name="mealName"
                  value={newMeal.mealName}
                  onChange={handleInputChange}
                  className="mt-1 p-2 w-full border border-gray-600 bg-gray-800 text-white rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-200"
                >
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={newMeal.description}
                  onChange={handleInputChange}
                  className="mt-1 p-2 w-full border border-gray-600 bg-gray-800 text-white rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="cost"
                  className="block text-sm font-medium text-gray-200"
                >
                  Cost
                </label>
                <input
                  type="number"
                  id="cost"
                  name="cost"
                  value={newMeal.cost}
                  onChange={handleInputChange}
                  className="mt-1 p-2 w-full border border-gray-600 bg-gray-800 text-white rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="category"
                  className="block text-sm font-medium text-gray-200"
                >
                  Category
                </label>
                <select
                  id="category"
                  name="category"
                  value={newMeal.category}
                  onChange={handleInputChange}
                  className="mt-1 p-2 w-full border border-gray-600 bg-gray-800 text-white rounded-md focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="category1">Category 1</option>
                  <option value="category2">Category 2</option>
                  <option value="category3">Category 3</option>
                  <option value="newCategory">Create New Category</option>
                </select>
                {newMeal.category === "newCategory" && (
                  <input
                    type="text"
                    value={newCategory}
                    onChange={handleCategoryChange}
                    placeholder="Enter new category"
                    className="mt-2 p-2 w-full border border-gray-600 bg-gray-800 text-white rounded-md"
                  />
                )}
              </div>
              <div className="mb-4">
                <CldUploadWidget
                  uploadPreset={cloudPresetName}
                  options={{
                    sources: ["local", "camera"],
                    multiple: false,
                    maxFiles: 1,
                  }}
                  onSuccess={(result) => {
                    setNewMeal((prev) => ({
                      ...prev,
                      image: result.info.secure_url,
                    }));
                  }}
                >
                  {({ open }) => (
                    <button
                      className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                      onClick={(e) => {
                        e.preventDefault();
                        open();
                      }}
                    >
                      Upload an Image
                    </button>
                  )}
                </CldUploadWidget>
              </div>
              <div className="flex justify-center gap-4 mt-6">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={isEditModal ? handleEditMeal : handleCreateMeal}
                  className="px-6 py-2 bg-blue-700 text-white rounded-md hover:bg-blue-800"
                >
                  {isEditModal ? "Save Changes" : "Create Meal"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Search bar with categories */}
      <form className="max-w-lg mx-auto mb-6">
        <div className="flex items-center space-x-2">
          <div className="relative z-20">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex-shrink-0 z-10 inline-flex items-center py-2.5 px-4 text-sm font-medium text-center text-gray-900 bg-gray-100 border border-gray-300 rounded-s-lg hover:bg-gray-200 focus:ring-4 focus:outline-none focus:ring-gray-100 dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-gray-700 dark:text-white dark:border-gray-600"
            >
              {selectedCategory} <ChevronDown className="w-4 h-4 ms-2" />
            </button>
            {dropdownOpen && (
              <div className="absolute bg-white divide-y divide-gray-100 rounded-lg shadow w-44 dark:bg-gray-700 max-h-60 overflow-y-auto z-30">
                <ul className="py-2 text-sm text-gray-700 dark:text-gray-200">
                  <li>
                    <button
                      type="button"
                      className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                      onClick={() => handleCategorySelect("All")}
                    >
                      All
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                      onClick={() => handleCategorySelect("category1")}
                    >
                      Category 1
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                      onClick={() => handleCategorySelect("category2")}
                    >
                      Category 2
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                      onClick={() => handleCategorySelect("category3")}
                    >
                      Category 3
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
          <div className="relative w-full">
            <input
              type="search"
              id="search-dropdown"
              className="block p-2.5 w-full z-20 text-sm text-gray-900 bg-gray-50 rounded-e-lg border-s-gray-50 border-s-2 border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-s-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:border-blue-500"
              placeholder="Search Meals..."
              value={searchQuery}
              onChange={handleSearchChange}
              required
            />
            <button
              type="submit"
              className="absolute top-0 end-0 p-2.5 text-sm font-medium h-full text-white bg-blue-700 rounded-e-lg border border-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              <Search className="w-4 h-4" />
              <span className="sr-only">Search</span>
            </button>
          </div>
        </div>
      </form>

      {/* Meals table */}
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 hidden sm:table">
          <thead className="text-xs text-gray-700 uppercase bg-gray-100 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th className="px-6 py-3">Meal Name</th>
              <th className="px-6 py-3">Cost</th>
              <th className="px-6 py-3">Category</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredMeals.map((meal) => (
              <tr
                key={meal._id || meal.mealName}
                className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
              >
                <td className="px-6 py-4">{meal.mealName}</td>
                <td className="px-6 py-4">{meal.cost}</td>
                <td className="px-6 py-4">{meal.category}</td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => handleMealClick(meal)}
                    className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteMeal(meal)}
                    className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 ml-2"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Mobile view as stacked cards */}
        <div className="sm:hidden">
          {filteredMeals.map((meal) => (
            <div
              key={meal._id || meal.mealName}
              className="bg-white shadow-md rounded-lg mb-4 p-4 dark:bg-gray-800 dark:text-white"
            >
              <div className="flex justify-between mb-2">
                <strong>Meal Name:</strong>
                <span>{meal.mealName}</span>
              </div>
              <div className="flex justify-between mb-2">
                <strong>Cost:</strong>
                <span>{meal.cost}</span>
              </div>
              <div className="flex justify-between mb-2">
                <strong>Category:</strong>
                <span>{meal.category}</span>
              </div>
              <div className="flex justify-between">
                <button
                  onClick={() => handleMealClick(meal)}
                  className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDeleteMeal(meal)}
                  className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MealsManagement;
