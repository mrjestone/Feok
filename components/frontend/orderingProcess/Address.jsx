"use client";

import { useState, useContext, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { OrderContext } from "@/app/context/OrderContext";

export default function Address({ onNext, isInEditMode }) {
  const { deliveryAddress, setDeliveryAddress, validateAddress } =
    useContext(OrderContext);

  const [selectedBlock, setSelectedBlock] = useState("");
  const [selectedSide, setSelectedSide] = useState("");
  const [selectedFloor, setSelectedFloor] = useState("");
  const [selectedRoom, setSelectedRoom] = useState("");
  const [isBlockOpen, setIsBlockOpen] = useState(false);
  const [isSideOpen, setIsSideOpen] = useState(false);
  const [isFloorOpen, setIsFloorOpen] = useState(false);
  const [isRoomOpen, setIsRoomOpen] = useState(false);
  const [selectedSavedAddress, setSelectedSavedAddress] = useState(null);

  // Added validation state
  const [isValidationModalOpen, setIsValidationModalOpen] = useState(false);
  const [validationErrors, setValidationErrors] = useState([]);

  const blocks = ["1", "2", "3", "4", "5", "6"];
  const sides = ["A", "B"];
  const floors = ["Ground Floor", "First Floor", "Second Floor", "Third Floor"];
  // Efficient way to generate rooms 1-120 as strings
const rooms = Array.from({length: 120}, (_, i) => (i + 1).toString());

  // Function to handle changes to address components
  const handleAddressChange = () => {
    const fullAddress = `Block ${selectedBlock}, ${selectedFloor}, Side ${selectedSide}, Room ${selectedRoom}`;
    setDeliveryAddress(fullAddress);
  };

  useEffect(() => {
    handleAddressChange();
  }, [selectedBlock, selectedSide, selectedFloor, selectedRoom]);


  // Add the current address to saved addresses
  const saveAddress = () => {
    const fullAddress = `Block ${selectedBlock}, ${selectedFloor}, Side ${selectedSide}, Room ${selectedRoom}`;
    if (fullAddress) {
      setSavedAddresses((prev) => {
        if (prev.includes(fullAddress)) {
          return prev;
        }
        return [...prev, fullAddress];
      });
    }
  };



  const address = `Block ${selectedBlock}, ${selectedFloor}, Side ${selectedSide}, Room ${selectedRoom}`;

  // This function would be called when the user tries to save or proceed
  // Update handleProceed to use onNext
  const handleProceed = () => {
    const validation = validateAddress();
    if (!validation.isValid) {
      setValidationErrors(validation.errors);
      setIsValidationModalOpen(true);
      return;
    }
    // Trigger Stepper's next step
    onNext();
  };

  return (
    <div className="p-6 max-w-screen-sm mx-auto">
      <h2 className="text-2xl font-bold mb-4">Select Address</h2>

      {/* Dropdowns */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 justify-center">
        {/* Block Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsBlockOpen(!isBlockOpen)}
            className="text-white bg-blue-700 hover:bg-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 w-full flex justify-center"
          >
            {selectedBlock || "Block"}
            <ChevronDown
              className="w-4 h-4 ms-3 inline-block"
              aria-hidden="true"
            />
          </button>
          {isBlockOpen && (
            <div className="absolute bg-gray-700 divide-y divide-gray-100 rounded-lg shadow w-full mt-2 z-10">
              <ul className="py-2 text-sm text-gray-100">
                {blocks.map((block, index) => (
                  <li key={index}>
                    <button
                      onClick={() => {
                        setSelectedBlock(block);
                        setIsBlockOpen(false);
                      }}
                      className="w-full px-4 py-2 hover:bg-gray-500"
                    >
                      {block}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Side Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsSideOpen(!isSideOpen)}
            className="text-white bg-blue-700 hover:bg-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 w-full flex justify-center"
          >
            {selectedSide || "Side"}
            <ChevronDown
              className="w-4 h-4 ms-3 inline-block"
              aria-hidden="true"
            />
          </button>
          {isSideOpen && (
            <div className="absolute bg-gray-700 divide-y divide-gray-100 rounded-lg shadow w-full mt-2 z-10">
              <ul className="py-2 text-sm text-gray-100">
                {sides.map((side, index) => (
                  <li key={index}>
                    <button
                      onClick={() => {
                        setSelectedSide(side);
                        setIsSideOpen(false);
                      }}
                      className="w-full px-4 py-2 hover:bg-gray-500"
                    >
                      {side}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Floor Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsFloorOpen(!isFloorOpen)}
            className="text-white bg-blue-700 hover:bg-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 w-full flex justify-center"
          >
            {selectedFloor || "Floor"}
            <ChevronDown
              className="w-4 h-4 ms-3 inline-block"
              aria-hidden="true"
            />
          </button>
          {isFloorOpen && (
            <div className="absolute bg-gray-700 divide-y divide-gray-100 rounded-lg shadow w-full mt-2 z-10">
              <ul className="py-2 text-sm text-gray-100">
                {floors.map((floor, index) => (
                  <li key={index}>
                    <button
                      onClick={() => {
                        setSelectedFloor(floor);
                        setIsFloorOpen(false);
                      }}
                      className="w-full px-4 py-2 hover:bg-gray-500"
                    >
                      {floor}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Room Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsRoomOpen(!isRoomOpen)}
            className="text-white bg-blue-700 hover:bg-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 w-full flex justify-center"
          >
            {selectedRoom || "Room"}
            <ChevronDown
              className="w-4 h-4 ms-3 inline-block"
              aria-hidden="true"
            />
          </button>
          {isRoomOpen && (
            <div className="absolute bg-gray-700 divide-y divide-gray-100 rounded-lg shadow w-full mt-2 z-10">
              <ul className="py-2 text-sm text-gray-100">
                {rooms.map((room, index) => (
                  <li key={index}>
                    <button
                      onClick={() => {
                        setSelectedRoom(room);
                        setIsRoomOpen(false);
                      }}
                      className="w-full px-4 py-2 hover:bg-gray-500"
                    >
                      {room}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 p-4 bg-gray-900 rounded-lg">
        <h3 className="font-semibold text-xl">Full Address</h3>
        <p>{address || "Please select all fields to generate an address"}</p>
      </div>


      {/* Validation Modal */}
      {isValidationModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 z-50">
          <div className="relative w-full max-w-md bg-gray-800 text-white rounded-lg p-6 sm:p-8 overflow-hidden">
            <div className="flex flex-col items-center">
              <h2 className="text-2xl font-semibold mt-4">
                Please fill in the required fields:
              </h2>
              <ul className="mt-4">
                {validationErrors.map((error, index) => (
                  <li key={index} className="mb-2">
                    {error}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex justify-center">
                <button
                  onClick={() => {
                    setIsValidationModalOpen(false);
                    setValidationErrors([]);
                  }}
                  className="w-full sm:w-auto px-8 py-3 bg-blue-600 text-white rounded-md"
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* This would be the button to proceed to the next step */}
      {!isInEditMode && (
        <div className="flex justify-center mt-6">
          <button
            onClick={handleProceed}
            className="w-full sm:w-auto px-8 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 sm:px-4 sm:py-2 md:px-6 md:py-3 text-xl sm:text-lg"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
