function ClassicTemplate({ resumeData }) {

  return (

    <div className="classic-template">

      <div className="classic-header">

        <h1>
          {resumeData.name}
        </h1>

        <p>
          {resumeData.email}
          {" | "}
          {resumeData.phone}
        </p>

      </div>

      <div className="mt-4">

        <h4>
          Summary
        </h4>

        <p>
          {resumeData.summary}
        </p>

      </div>

      <div className="mt-4">

        <h4>
          Education
        </h4>

        {
          resumeData.education.map(
            (edu, index) => (

              <div key={index}>

                <strong>
                  {edu.degree}
                </strong>

                <p>
                  {edu.college}
                  {" - "}
                  {edu.year}
                </p>

              </div>

            )
          )
        }

      </div>

      <div className="mt-4">

        <h4>
          Experience
        </h4>

        {
          resumeData.experience.map(
            (exp, index) => (

              <div key={index}>

                <strong>
                  {exp.role}
                </strong>

                <p>
                  {exp.company}
                  {" - "}
                  {exp.years}
                </p>

              </div>

            )
          )
        }

      </div>

      <div className="mt-4">

        <h4>
          Skills
        </h4>

        <p>
          {resumeData.skills.join(", ")}
        </p>

      </div>

    </div>

  );

}

export default ClassicTemplate;