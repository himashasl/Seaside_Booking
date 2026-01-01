import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    let errors = {};

    if (!/^[A-Za-z\s]+$/.test(formData.name)) {
      errors.name = "Name can only contain letters and spaces.";
    }

    if (formData.age === "" || isNaN(formData.age) || Number(formData.age) <= 0) {
      errors.age = "Age must be a positive number.";
    }

    setErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "age") {
      if (!/^\d*$/.test(value)) {
        return; 
      }
    }

    if (name === "name") {
      if (!/^[A-Za-z\s]*$/.test(value)) {
        return;
      }
    }

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    if (!formData.name || !formData.email || !formData.password || !formData.age) {
      return alert("Please fill in all fields.");
    }

    try {
      const response = await axios.post("http://localhost:5000/api/users/register", {
        ...formData,
        age: Number(formData.age),
      });

      if (response.status === 201) {
        alert("Registration Successful");
        navigate("/login");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Register failed. Please try again.");
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex justify-center items-center py-12 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundImage: `url('https://res.klook.com/images/fl_lossy.progressive,q_65/c_fill,w_1200,h_630/w_80,x_15,y_15,g_south_west,l_Klook_water_br_trans_yhcmh3/activities/gexl8q3mpcscovgroczo/Whale%20and%20Dolphin%20Watching%20in%20Mirissa%2C%20Sri%20Lanka.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="w-full max-w-md bg-white bg-opacity-90 p-8 rounded-2xl shadow-xl border border-blue-600">
        <h1 className="text-2xl font-bold text-center text-blue-800 mb-6">Register Here!</h1>
        <form onSubmit={handleRegister} className="space-y-4">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-gray-700 font-medium">Name</label>
            <input
              type="text"
              placeholder="Enter Your Name"
              name="name"
              id="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 mt-1 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-gray-700 font-medium">Email</label>
            <input
              type="email"
              placeholder="Enter Your Email"
              name="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 mt-1 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-gray-700 font-medium">Password</label>
            <input
              type="password"
              placeholder="Enter Your Password"
              name="password"
              id="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 mt-1 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Age */}
          <div>
            <label htmlFor="age" className="block text-gray-700 font-medium">Your Age</label>
            <input
              type="text"
              name="age"
              id="age"
              value={formData.age}
              onChange={handleChange}
              required
              placeholder="Enter your age (positive number only)"
              className="w-full px-4 py-2 mt-1 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.age && <p className="text-red-500 text-sm">{errors.age}</p>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 shadow-md transition-all duration-300"
          >
            Register
          </button>
        </form>

        {/* Already a User? Link */}
        <div className="mt-4 text-center text-gray-600">
          <span>Already a User? <a href="/login" className="text-blue-500 hover:underline">Login</a></span>
        </div>
      </div>
    </div>
  );
}

export default Register;
