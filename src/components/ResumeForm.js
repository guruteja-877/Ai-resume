function ResumeForm({ resumeData, setResumeData }) {

  function handleChange(e) {

    setResumeData({
      ...resumeData,
      [e.target.name]: e.target.value
    });

  }

  function handleImageChange(e) {

    const file = e.target.files[0];

    const reader = new FileReader();

    reader.onloadend = () => {

      setResumeData({
        ...resumeData,
        image: reader.result
      });

    };

    if (file) {
      reader.readAsDataURL(file);
    }

  }

  function handleEducationChange(index, field, value) {

    const updatedEducation = [...resumeData.education];

    updatedEducation[index][field] = value;

    setResumeData({
      ...resumeData,
      education: updatedEducation
    });

  }

  function addEducation() {

    setResumeData({
      ...resumeData,

      education: [
        ...resumeData.education,

        {
          college: "",
          degree: "",
          year: ""
        }
      ]

    });

  }

  function removeEducation(index) {

    const updatedEducation =
      resumeData.education.filter(
        (_, i) => i !== index
      );

    setResumeData({
      ...resumeData,
      education: updatedEducation
    });

  }
    function handleExperienceChange(index, field, value) {

    const updatedExperience = [...resumeData.experience];

    updatedExperience[index][field] = value;

    setResumeData({
      ...resumeData,
      experience: updatedExperience
    });

  }

  function addExperience() {

    setResumeData({
      ...resumeData,

      experience: [
        ...resumeData.experience,

        {
          company: "",
          role: "",
          years: ""
        }
      ]

    });

  }

  function removeExperience(index) {

    const updatedExperience =
      resumeData.experience.filter(
        (_, i) => i !== index
      );

    setResumeData({
      ...resumeData,
      experience: updatedExperience
    });

  }

  function handleSkillChange(index, value) {

    const updatedSkills = [...resumeData.skills];

    updatedSkills[index] = value;

    setResumeData({
      ...resumeData,
      skills: updatedSkills
    });

  }

  function addSkill() {

    setResumeData({
      ...resumeData,

      skills: [
        ...resumeData.skills,
        ""
      ]

    });

  }

  function removeSkill(index) {

    const updatedSkills =
      resumeData.skills.filter(
        (_, i) => i !== index
      );

    setResumeData({
      ...resumeData,
      skills: updatedSkills
    });

  }
    return (

    <div className="card shadow-lg border-0 p-4 form-section">

      <h2 className="mb-4 text-center">
        Resume Form
      </h2>

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        className="form-control mb-3"
        value={resumeData.name}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        className="form-control mb-3"
        value={resumeData.email}
        onChange={handleChange}
      />

      <input
        type="text"
        name="phone"
        placeholder="Enter Phone"
        className="form-control mb-3"
        value={resumeData.phone}
        onChange={handleChange}
      />

      <textarea
        name="summary"
        placeholder="Professional Summary"
        className="form-control mb-3"
        rows="4"
        value={resumeData.summary}
        onChange={handleChange}
      />
      <h4 className="mt-4">
  Select Template
</h4>

<select
  className="form-select mb-4"
  value={resumeData.selectedTemplate}
  onChange={(e) =>
    setResumeData({
      ...resumeData,
      selectedTemplate: e.target.value
    })
  }
>

  <option value="modern">
    Modern Template
  </option>

  <option value="classic">
    Classic Template
  </option>

</select>

      <h4 className="mt-4">
        Profile Image
      </h4>

      <input
        type="file"
        className="form-control mb-3"
        onChange={handleImageChange}
      />

      <h4 className="mt-4">
        Education
      </h4>

      {
        resumeData.education.map((edu, index) => (

          <div
            key={index}
            className="border rounded p-3 mb-3"
          >

            <input
              type="text"
              placeholder="College"
              className="form-control mb-2"
              value={edu.college}
              onChange={(e) =>
                handleEducationChange(
                  index,
                  "college",
                  e.target.value
                )
              }
            />

            <input
              type="text"
              placeholder="Degree"
              className="form-control mb-2"
              value={edu.degree}
              onChange={(e) =>
                handleEducationChange(
                  index,
                  "degree",
                  e.target.value
                )
              }
            />

            <input
              type="text"
              placeholder="Year"
              className="form-control mb-2"
              value={edu.year}
              onChange={(e) =>
                handleEducationChange(
                  index,
                  "year",
                  e.target.value
                )
              }
            />

            <button
              className="btn btn-danger"
              onClick={() =>
                removeEducation(index)
              }
            >
              Remove
            </button>

          </div>

        ))
      }

      <button
        className="btn btn-primary mb-4"
        onClick={addEducation}
      >
        Add Education
      </button>
            <h4>
        Experience
      </h4>

      {
        resumeData.experience.map((exp, index) => (

          <div
            key={index}
            className="border rounded p-3 mb-3"
          >

            <input
              type="text"
              placeholder="Company"
              className="form-control mb-2"
              value={exp.company}
              onChange={(e) =>
                handleExperienceChange(
                  index,
                  "company",
                  e.target.value
                )
              }
            />

            <input
              type="text"
              placeholder="Role"
              className="form-control mb-2"
              value={exp.role}
              onChange={(e) =>
                handleExperienceChange(
                  index,
                  "role",
                  e.target.value
                )
              }
            />

            <input
              type="text"
              placeholder="Years"
              className="form-control mb-2"
              value={exp.years}
              onChange={(e) =>
                handleExperienceChange(
                  index,
                  "years",
                  e.target.value
                )
              }
            />

            <button
              className="btn btn-danger"
              onClick={() =>
                removeExperience(index)
              }
            >
              Remove
            </button>

          </div>

        ))
      }

      <button
        className="btn btn-success mb-4"
        onClick={addExperience}
      >
        Add Experience
      </button>

      <h4>
        Skills
      </h4>

      {
        resumeData.skills.map((skill, index) => (

          <div
            key={index}
            className="d-flex gap-2 mb-2"
          >

            <input
              type="text"
              placeholder="Skill"
              className="form-control"
              value={skill}
              onChange={(e) =>
                handleSkillChange(
                  index,
                  e.target.value
                )
              }
            />

            <button
              className="btn btn-danger"
              onClick={() =>
                removeSkill(index)
              }
            >
              X
            </button>

          </div>

        ))
      }

      <button
        className="btn btn-dark mt-2"
        onClick={addSkill}
      >
        Add Skill
      </button>

    </div>

  );

}

export default ResumeForm;