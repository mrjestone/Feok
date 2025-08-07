import { Phone } from "lucide-react";

export default function RegPhoneNumber() {
  return (
    <div>
      {" "}
      {/* Phone Number Form */}
      <form className="max-w-sm mx-4 ">
        <label
          htmlFor="phone-input"
          className="block mb-2 text-sm font-medium lg:text-2xl text-gray-900 dark:text-white"
        >
          Phone number:
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 start-0 top-0 flex items-center ps-3.5 pointer-events-none">
            <Phone className="w-4 h-4 text-gray-500 dark:text-gray-400" />
          </div>
          <input
            type="tel" // "tel" allows for a number-based keyboard while also accepting a phone number format
            id="phone-input"
            aria-describedby="helper-text-explanation"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}"
            placeholder="07-8678-5495"
            required
          />
        </div>
        <p
          id="helper-text-explanation"
          className="mt-2 text-sm lg:text-lg text-gray-500 dark:text-gray-400"
        >
          Phone number that'll be used to pay for this order.
        </p>
      </form>
    </div>
  );
}
