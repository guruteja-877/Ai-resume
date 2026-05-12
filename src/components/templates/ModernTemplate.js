function ModernTemplate({ resumeData }) {

  return (

    <div className="modern-template">

      <div className="text-center">

        {
          resumeData.image && (

            <img
              src={resumeData.image}
              alt="profile"
              className="profile-image mb-3"
            />

          )
        }

        <h1 className="fw-bold">
          {resumeData.name}
        </h1>

        <p>
          {resumeData.email}
        </p>

        <p>
          {resumeData.phone}
        </p>

      </div>

      <hr />

      <h3>
        Professional Summary
      </h3>

      <p>
        {resumeData.summary}
      </p>

      <hr />

      <h3>
        Education
      </h3>

      {
        resumeData.education.map(
          (edu, index) => (

            <div key={index}>

              <h5>
                {edu.college}
              </h5>

              <p>
                {edu.degree}
                {" - "}
                {edu.year}
              </p>

            </div>

          )
        )
      }

      <hr />

      <h3>
        Experience
      </h3>

      {
        resumeData.experience.map(
          (exp, index) => (

            <div key={index}>

              <h5>
                {exp.company}
              </h5>

              <p>
                {exp.role}
                {" ("}
                {exp.years}
                {")"}
              </p>

            </div>

          )
        )
      }

      <hr />

      <h3>
        Skills
      </h3>

      <ul>

        {
          resumeData.skills.map(
            (skill, index) => (

              <li key={index}>
                {skill}
              </li>

            )
          )
        }

      </ul>

    </div>

  );

}

export default ModernTemplate;