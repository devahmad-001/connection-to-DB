"use client";

import axios from "axios";
import { useForm } from "react-hook-form";

export default function Home() {
  const { register, handleSubmit } = useForm();

  // ✅ Make dataSaver async
  const dataSaver = async (data) => {
    try {
      const response =await axios.post('/api/users',data)
      console.log(response.data);
      
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(dataSaver)}>
        <input
          {...register("name")}
          type="text"
          placeholder="Enter your name"
        />
        <input
          {...register("email")}
          type="email"
          placeholder="Enter your email"
        />
        <button type="submit">Click Here</button>
      </form>
    </>
  );
}

//       By using the fetch

//   const res = await fetch("/api/users", {
//       method: "POST",
//       headers: {
//           "Content-Type": "application/json",
//       },
//       // ✅ Send full data (object)
//       body: JSON.stringify(data),
//   });
// const result = await res.json();
// console.log("Response from server:", result);
// alert(result.message);

//  using the axios

// try {
//   const res = await axios.post("/api/users", data);
//   console.log(res);
// } catch (error) {
//   console.log(error);
// }
