import { useState, useEffect } from "react";

import Header from "../components/Header";
import ResumeForm from "../components/ResumeForm";
import ResumePreview from "../components/ResumePreview";

import "../styles/main.css";

function Home() {

  const [resumeData, setResumeData] = useState(() => {

    const savedData = localStorage.getItem("resumeData");

    return savedData
      ? JSON.parse(savedData)
      : {

          name: "",
          email: "",
          phone: "",
          summary: "",
          image: "",
          selectedTemplate:"modern",

          skills: [""],

          education: [
            {
              college: "",
              degree: "",
              year: ""
            }
          ],

          experience: [
            {
              company: "",
              role: "",
              years: ""
            }
          ]

        };

  });

  useEffect(() => {

    localStorage.setItem(
      "resumeData",
      JSON.stringify(resumeData)
    );

  }, [resumeData]);

  return (

    <div className="main-container">

      <Header />

      <div className="container-fluid p-4">

        <div className="row g-4">

          <div className="col-lg-5">

            <ResumeForm
              resumeData={resumeData}
              setResumeData={setResumeData}
            />

          </div>

          <div className="col-lg-7">

            <ResumePreview
              resumeData={resumeData}
            />

          </div>

        </div>

      </div>

    </div>

  );

}

export default Home;