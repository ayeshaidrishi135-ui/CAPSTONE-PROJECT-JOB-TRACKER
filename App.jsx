import { useState } from "react";

function App() {
  const [jobs, setJobs] = useState([
    { id: 1, company: "Google", role: "Frontend Developer" },
    { id: 2, company: "Amazon", role: "Backend Developer" }
  ]);

  const deleteJob = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-4">Job Tracker</h1>

      {jobs.map((job) => (
        <div key={job.id} className="border p-3 mb-2 rounded">
          <h2 className="font-semibold">{job.company}</h2>
          <p>{job.role}</p>

          <button
            onClick={() => deleteJob(job.id)}
            className="text-red-500"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;