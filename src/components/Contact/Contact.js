import React from "react";

function Contact() {
  return (
    <section
      id="contact"
      class="p-10 bg-gray-100 pattern-hive-gray-300/50 pattern-hive-scale-[1]"
    >
      <div class="max-w-2xl m-auto py-8 px-4 bg-white rounded-md shadow-lg">
        <h2 class="mb-4 text-4xl tracking-tight font-bold text-center text-black-500">
          Contact
        </h2>

        <form action="smetekmaciej01@outlook.com" class="space-y-8">
          <div>
            <label
              for="email"
              class="block mb-2 text-sm font-medium text-gray-600"
            >
              Your email
            </label>
            <input
              type="email"
              id="email"
              class="shadow-sm bg-gray-200 border text-gray-700 text-sm rounded-lg block w-full p-2.5"
              placeholder="example@gmail.com"
              required
            />
          </div>
          <div>
            <label
              for="name"
              class="block mb-2 text-sm font-medium text-gray-500"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              class="hadow-sm bg-gray-200 border text-gray-700 text-sm rounded-lg block w-full p-2.5"
              placeholder="Please provide full name"
              required
            />
          </div>
          <div class="sm:col-span-2">
            <label
              for="message"
              class="block mb-2 text-sm font-medium text-gray-500"
            >
              Your message
            </label>
            <textarea
              id="message"
              rows="8"
              class="block p-2.5 w-full text-sm text-gray-500 bg-gray-200 rounded-lg   "
              placeholder="Leave a comment..."
            ></textarea>
          </div>
          <button
            type="submit"
            class="py-3 px-5 text-sm font-medium text-center text-white rounded-lg bg-blue-500 "
          >
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
