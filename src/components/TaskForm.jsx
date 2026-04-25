import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTask } from "../context/TaskContext";
import { generateId } from "../utils/helpers";

// CHANGE: add/remove steps as needed
// CHANGE: add/remove fields in each step to match the domain
const TaskForm = ({ task, onClose }) => {
  const [step, setStep] = useState(1);
  const { addTask, updateTask } = useTask();
  const isEdit = !!task; // if task passed in — it's edit mode

  const { register, handleSubmit, formState: { errors }, trigger } = useForm({
    defaultValues: task || {}, // pre-fill on edit
  });

  const nextStep = async () => {
    // validate current step before moving forward
    const valid = await trigger(step === 1 ? ["title", "description"] : ["dueDate"]);
    if (valid) setStep(s => s + 1);
  };

  const onSubmit = (data) => {
    if (isEdit) {
      // CHANGE: update fields passed to updateTask
      updateTask({ ...task, ...data });
    } else {
      // CHANGE: update fields passed to addTask
      addTask({ ...data, id: generateId(), status: "active" });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg">
        <h2 className="text-xl font-bold mb-1">{isEdit ? "Edit Task" : "New Task"}</h2>

        {/* Step indicator */}
        <div className="flex gap-2 mb-5 mt-2">
          {[1, 2, 3].map(s => (
            <div key={s} className={`h-1.5 flex-1 rounded ${step >= s ? "bg-blue-500" : "bg-gray-200"}`} />
          ))}
        </div>

        {/* Step 1 — basic info */}
        {step === 1 && (
          <div className="space-y-3">
            <div>
              {/* CHANGE: update field names to match your domain */}
              <input {...register("title", { required: "Title is required" })}
                placeholder="Task title" className="w-full border p-2 rounded" />
              {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
            </div>
            <textarea {...register("description")} placeholder="Description"
              className="w-full border p-2 rounded h-20 resize-none" />
            {/* CHANGE: add more fields for step 1 */}
            <select {...register("priority")} className="w-full border p-2 rounded">
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
            </select>
          </div>
        )}

        {/* Step 2 — scheduling */}
        {step === 2 && (
          <div className="space-y-3">
            <div>
              {/* CHANGE: update field names */}
              <input {...register("dueDate", { required: "Due date is required" })}
                type="date" className="w-full border p-2 rounded" />
              {errors.dueDate && <p className="text-red-500 text-xs mt-1">{errors.dueDate.message}</p>}
            </div>
            <input {...register("assignee")} placeholder="Assignee name" className="w-full border p-2 rounded" />
            {/* CHANGE: add more fields for step 2 */}
          </div>
        )}

        {/* Step 3 — review */}
        {step === 3 && (
          <div className="space-y-2 text-sm text-gray-700">
            <p className="font-medium mb-2">Review before submitting:</p>
            {/* CHANGE: display whichever fields exist */}
            <p><span className="font-medium">Title:</span> {document.querySelector('[name="title"]')?.value}</p>
            <p className="text-gray-500 text-xs">Click Submit to save.</p>
          </div>
        )}

        {/* Navigation buttons */}
        <div className="flex gap-2 mt-5">
          {step > 1 && <button type="button" onClick={() => setStep(s => s - 1)} className="flex-1 border py-2 rounded">Back</button>}
          {step < 3 && <button type="button" onClick={nextStep} className="flex-1 bg-blue-500 text-white py-2 rounded">Next</button>}
          {step === 3 && <button onClick={handleSubmit(onSubmit)} className="flex-1 bg-green-500 text-white py-2 rounded">Submit</button>}
          <button type="button" onClick={onClose} className="flex-1 border py-2 rounded text-gray-500">Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default TaskForm;