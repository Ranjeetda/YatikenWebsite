"use client";

import Image from "next/image";

const people = [
  {
    id: 1,
    image: "/about/Kidus-picture.jpeg",
    name: "Kidus Dereje Zewde",
    role: "Lead Technological Advisor",
    linkedin: "",
  },
];

const TeamsCards = () => {
  return (
    <div className="flex flex-wrap justify-between gap-4">
      {people.map((person, index) => (
        <div
          key={person.id}
          className={`relative overflow-hidden rounded-full h-[45vh] border-2 border-primary w-[200px] transition-all duration-500 cursor-pointer group 
        ${index % 2 !== 0 ? "mt-16" : ""}`}
        onClick={() => person.linkedin && window.open(person.linkedin, "_blank")}
        >

          {/* Profile Image */}
          <Image
            src={person.image}
            alt={person.role}
            width={200}
            height={100}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 bg-white"
          />

          {/* Role Name Rotated Vertically */}
          <div className="absolute bottom-0 left-0 right-0  bg-gradient-to-t from-black/80 to-transparent text-white transition-all duration-500 ease-in-out z-20 flex justify-center items-center pb-40">
            {person.role && (
              <>
                
                <p className=" font-semibold text-white opacity-0 translate-y-50 transition-all duration-700 group-hover:opacity-100 group-hover:translate-y- 0 -rotate-90 origin-right mr-16 uppercase text-sm">
                  {person.name}<br/>
                  <span className="text-xs font bold">{person.role}</span>
                </p>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TeamsCards;
