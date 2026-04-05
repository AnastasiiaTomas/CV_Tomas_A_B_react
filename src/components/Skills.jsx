function Skills () {

  const skillsList = [
    "English: B1",
    "Devops: Docker, Kubernetes",
    "Database management systems: MySQL Server",
    "Administration of Windows Server 2020, linux ubuntu server",
    "Programming languages: C, C++, Python"
  ];

  return (
    <section className="mt-8">

      <h2 className="text-[#4c7c3a] text-sm tracking-[2px] border-b-2 border-[#4c7c3a] pb-1">
        SKILLS
      </h2>

      <ul className="list-disc pl-5 mt-3 text-sm">

        {skillsList.map((skill, index) => (
          <li key={index} className="mb-1">
            {skill}
          </li>
        ))}

      </ul>

    </section>
  );
}

export default Skills;