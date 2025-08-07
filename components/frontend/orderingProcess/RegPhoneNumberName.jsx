export default function RegPhoneNumberName() {
  return (
    <div>
      {" "}
      {/* Name Input Form */}
      <form className="max-w-sm mx-4 mt-6">
        <label
          htmlFor="name-input"
          className="block mb-2 text-sm font-medium lg:text-2xl text-gray-900 dark:text-white"
        >
          Name:
        </label>
        <div className="relative">
          <input
            type="text"
            id="name-input"
            aria-describedby="name-helper-text"
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            placeholder="eg. Elizabeth Deus Buma"
            required
          />
        </div>
        <p
          id="name-helper-text"
          className="mt-2 text-sm lg:text-lg text-gray-500 dark:text-gray-400"
        >
          Full name registered with the above phone number
        </p>
      </form>
    </div>
  );
}
