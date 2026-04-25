/*
  FILE PURPOSE:
  The login page with a 2-step form using React Hook Form.
  
  WHAT THIS FILE DOES:
  - Step 1: collects email + password (validated before moving to step 2)
  - Step 2: collects user preferences (role selection)
  - Uses React Hook Form for: input registration, validation, error messages
  - On final submit: calls login() from AuthContext, then navigates to "/"
  - Step indicator bar shows progress visually

  WHEN INTERVIEWER ASKS ABOUT REACT HOOK FORM:
  - "register() connects an input to the form — tracks its value and validation"
  - "handleSubmit() runs validation first, then calls your function if valid"
  - "formState.errors contains error messages for each failed field"
  - "trigger() manually validates specific fields — we use this before going to step 2"
  - "getValues() reads current field values without triggering re-render"

  WHEN INTERVIEWER ASKS ABOUT MULTI-STEP FORM:
  - "We use a 'step' state to track which step to show"
  - "Before moving to next step — we validate only the current step's fields using trigger()"
  - "All fields stay registered across steps so final submit gets all values"

  HOW TO CHANGE FOR INTERVIEW:
  - Add a step 3 for phone/OTP verification
  - Add more fields to step 1: username, phone number
  - Add registration form as a separate tab
  - Change validation rules: minLength, pattern for email, etc.
  - CHANGE: update field names (email, password, role) to match your domain
*/

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [step, setStep] = useState(1); // tracks current step: 1 or 2
  const { login } = useAuth();
  const navigate = useNavigate();

  const {
    register,           // connects inputs to the form
    handleSubmit,       // validates and calls your function
    formState: { errors }, // contains validation error messages
    trigger,            // manually validates specific fields
  } = useForm();

  const onNext = async () => {
    // validate step 1 fields before moving forward
    // CHANGE: list the field names from step 1 here
    const valid = await trigger(["email", "password"]);
    if (valid) setStep(2);
  };

  const onSubmit = (data) => {
    // data contains all field values from all steps
    // CHANGE: pass whatever fields your login API needs
    login(data.email, data.password);
    navigate("/"); // CHANGE: navigate to your home/dashboard route
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow w-full max-w-md">
        <h1 className="text-2xl font-bold mb-2">Task Manager</h1>

        {/* Step progress bar — one bar per step */}
        {/* CHANGE: add more bars if you add more steps */}
        <div className="flex gap-2 mb-6">
          <div className={`h-2 flex-1 rounded ${step >= 1 ? "bg-blue-500" : "bg-gray-200"}`} />
          <div className={`h-2 flex-1 rounded ${step >= 2 ? "bg-blue-500" : "bg-gray-200"}`} />
        </div>

        {/* STEP 1 — Login credentials */}
        {step === 1 && (
          <div>
            <h2 className="text-lg font-semibold mb-4">Step 1: Enter credentials</h2>

            {/* Email field — register("fieldName", validationRules) */}
            {/* CHANGE: update field name, placeholder, and validation rules */}
            <input
              {...register("email", { required: "Email is required" })}
              placeholder="Email address"
              className="w-full border p-2 rounded mb-1"
            />
            {/* show error message if validation fails */}
            {errors.email && <p className="text-red-500 text-xs mb-2">{errors.email.message}</p>}

            {/* Password field */}
            {/* CHANGE: update minLength value if needed */}
            <input
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Minimum 6 characters" }
              })}
              type="password"
              placeholder="Password"
              className="w-full border p-2 rounded mb-1 mt-2"
            />
            {errors.password && <p className="text-red-500 text-xs mb-2">{errors.password.message}</p>}

            {/* handleSubmit(onNext) — validates first, then calls onNext */}
            <button onClick={handleSubmit(onNext)} className="w-full bg-blue-500 text-white py-2 rounded mt-2 hover:bg-blue-600">
              Next →
            </button>
          </div>
        )}

        {/* STEP 2 — Preferences */}
        {/* CHANGE: add whatever preference fields the interviewer asks for */}
        {step === 2 && (
          <div>
            <h2 className="text-lg font-semibold mb-4">Step 2: Your role</h2>

            <select {...register("role")} className="w-full border p-2 rounded mb-4">
              {/* CHANGE: update options to match your domain */}
              <option value="developer">Developer</option>
              <option value="manager">Manager</option>
              <option value="designer">Designer</option>
            </select>

            <div className="flex gap-2">
              {/* Back button — just decrements step */}
              <button onClick={() => setStep(1)} className="flex-1 border py-2 rounded hover:bg-gray-100">← Back</button>
              {/* handleSubmit(onSubmit) — validates all fields then submits */}
              <button onClick={handleSubmit(onSubmit)} className="flex-1 bg-blue-500 text-white py-2 rounded hover:bg-blue-600">Login</button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Login;