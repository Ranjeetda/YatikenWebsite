"use client";

import { useState } from "react";
import { MapPin, ChevronDown, Briefcase, Clock, ChevronUp } from "lucide-react";
import { isStatic } from "../lib/submitForm";

let CareersPage = () => {
  let [e, s] = useState("all"),
    [r, a] = useState(null),
    [m, x] = useState(!1),
    [p, u] = useState(null),
    h = [
      {
        id: 1,
        title: "Senior Full Stack Developer",
        category: "engineering",
        location: "Remote",
        type: "Full-time",
        experience: "5+ years",
        description: "We're looking for an experienced Full Stack Developer to join our team...",
        requirements: [
          "Strong experience with React, Node.js, and modern JavaScript",
          "Experience with cloud platforms (AWS/Azure/GCP)",
          "Understanding of CI/CD pipelines",
          "Experience with microservices architecture",
        ],
        responsibilities: [
          "Design and implement scalable applications",
          "Write clean, maintainable code",
          "Collaborate with cross-functional teams",
          "Mentor junior developers",
        ],
      },
      {
        id: 2,
        title: "UI/UX Designer",
        category: "design",
        location: "Hybrid",
        type: "Full-time",
        experience: "3+ years",
        description: "Looking for a creative UI/UX Designer to create amazing user experiences...",
        requirements: [
          "Strong portfolio demonstrating UI/UX projects",
          "Proficiency in Figma and Adobe Creative Suite",
          "Understanding of user-centered design principles",
          "Experience with design systems",
        ],
        responsibilities: [
          "Create user-centered designs",
          "Conduct user research",
          "Create wireframes and prototypes",
          "Collaborate with developers",
        ],
      },
    ],
    [g, b] = useState({
      name: "",
      email: "",
      phone: "",
      resume: null,
      coverLetter: "",
    }),
    y = (e) => {
      (u(e), x(!0));
    },
    j = "all" === e ? h : h.filter((s) => s.category === e);
  return (
    <div className="min-h-screen bg-black text-white">
      <section className="bg-gradient-to-br from-gray-900 to-black py-16">
        <div className="container mx-auto px-4 mt-16">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {"Join Our "}
              <span className="text-yellow-400">Team</span>
            </h1>
            <p className="text-xl text-gray-300 mb-2">
              Build your career with us and help shape the future of technology
            </p>
          </div>
        </div>
      </section>
      <section className=" px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-wrap gap-4 mb-8 justify-center">
            {[
              {
                id: "all",
                name: "All Positions",
              },
              {
                id: "engineering",
                name: "Engineering",
              },
              {
                id: "design",
                name: "Design",
              },
              {
                id: "marketing",
                name: "Marketing",
              },
              {
                id: "management",
                name: "Management",
              },
              {
                id: "consulting",
                name: "Consulting",
              },
            ].map((r) => (
              <button
                key={r.id}
                onClick={() => s(r.id)}
                className={"px-6 py-2 rounded-full ".concat(
                  e === r.id
                    ? "bg-yellow-400 text-black"
                    : "border border-yellow-400 text-yellow-400 hover:bg-yellow-400/10",
                )}
              >
                {r.name}
              </button>
            ))}
          </div>
          <div className="space-y-6">
            {j.map((e) => (
              <div key={e.id} className="bg-gray-900 rounded-lg p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{e.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                      <span className="flex items-center gap-1">
                        <MapPin size={16} />
                        {e.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Briefcase size={16} />
                        {e.type}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={16} />
                        {e.experience}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => y(e)}
                    className="bg-yellow-400 text-black px-6 py-2 rounded-full hover:bg-yellow-500 transition"
                  >
                    Apply Now
                  </button>
                </div>
                <button
                  onClick={() => a(r === e.id ? null : e.id)}
                  className="mt-4 text-yellow-400 flex items-center gap-2"
                >
                  {r === e.id ? (
                    <>
                      {"Less Details "}
                      <ChevronUp size={20} />
                    </>
                  ) : (
                    <>
                      {"More Details "}
                      <ChevronDown size={20} />
                    </>
                  )}
                </button>
                {r === e.id && (
                  <div className="mt-4 space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Description</h4>
                      <p className="text-gray-400">{e.description}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Requirements</h4>
                      <ul className="list-disc list-inside text-gray-400">
                        {e.requirements.map((e, s) => (
                          <li key={s}>{e}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Responsibilities</h4>
                      <ul className="list-disc list-inside text-gray-400">
                        {e.responsibilities.map((e, s) => (
                          <li key={s}>{e}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      {m && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-gray-900 rounded-lg p-8 max-w-2xl w-full">
            <h2 className="text-2xl font-bold mb-6">
              {"Apply for "}
              {p.title}
            </h2>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (isStatic) {
                  // No server to receive the resume in the static build.
                  return alert("Please email your resume to contact@yatiken.com with the job title in the subject.");
                }
                const payload = new FormData();
                Object.entries(g).forEach(([key, value]) => payload.append(key, value ?? ""));
                payload.append("job", p.title);
                const res = await fetch("/api/careers/", { method: "POST", body: payload }).catch(() => null);
                if (!res?.ok) return alert("Sorry, your application could not be sent. Please try again.");
                alert("Application sent.");
                x(!1);
              }}
              className="space-y-6"
            >
              <div>
                <label className="block mb-2">
                  Name<span className="text-[red]">*</span>
                </label>
                <input
                  type="text"
                  required={!0}
                  className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700"
                  onChange={(e) =>
                    b({
                      ...g,
                      name: e.target.value,
                    })
                  }
                />
              </div>
              <div>
                <label className="block mb-2">
                  Email<span className="text-[red]">*</span>
                </label>
                <input
                  type="email"
                  required={!0}
                  className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700"
                  onChange={(e) =>
                    b({
                      ...g,
                      email: e.target.value,
                    })
                  }
                />
              </div>
              <div>
                <label className="block mb-2">
                  Phone<span className="text-[red]">*</span>
                </label>
                <input
                  type="tel"
                  required={!0}
                  className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700"
                  onChange={(e) =>
                    b({
                      ...g,
                      phone: e.target.value,
                    })
                  }
                />
              </div>
              <div>
                <label className="block mb-2">
                  Resume<span className="text-[red]">*</span>
                </label>
                <input
                  type="file"
                  required={!0}
                  accept=".pdf,.doc,.docx"
                  className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700"
                  onChange={(e) =>
                    b({
                      ...g,
                      resume: e.target.files[0],
                    })
                  }
                />
              </div>
              <div>
                <label className="block mb-2">Cover Letter</label>
                <textarea
                  className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700"
                  rows="4"
                  onChange={(e) =>
                    b({
                      ...g,
                      coverLetter: e.target.value,
                    })
                  }
                />
              </div>
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="bg-yellow-400 text-black px-6 py-2 rounded-full hover:bg-yellow-500 transition"
                >
                  Submit Application
                </button>
                <button
                  type="button"
                  onClick={() => x(!1)}
                  className="border border-yellow-400 text-yellow-400 px-6 py-2 rounded-full hover:bg-yellow-400/10 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CareersPage;
