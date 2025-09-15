import { useState } from "react";

export const Short = () => {
  const [isLoggedIn, setLoggedIn] = useState(true);
  const [user, setUser] = useState("");

  return (
    <div className="max-w-2xl mx-auto mt-5 p-5">
      <h1 className="text-center font-bold text-3xl pb-4">
        Welcome to the shortcircuit Evaluation!
      </h1>

      {/* Text left-aligned inside a centered container */}
      {isLoggedIn && (
        <p className="pb-4 font-bold text-left">
          You are logged in!
        </p>
      )}

      <p className="pb-4 text-left">
        {user ? `Hello ${user}` : "Please log in!"}
      </p>

      <div className="flex gap-4 justify-center flex-wrap">
        <button
          onClick={() => setLoggedIn(!isLoggedIn)}
          className="bg-black text-white p-2 rounded w-full max-w-[200px]"
        >
          Toggle Login State
        </button>
        <button
          onClick={() => setUser("yashvi patel")}
          className="bg-black text-white p-2 rounded w-full max-w-[200px]"
        >
          Set User
        </button>
        <button
          onClick={() => setUser("")}
          className="bg-black text-white p-2 rounded w-full max-w-[200px]"
        >
          Clear User
        </button>
      </div>
    </div>
  );
};
