import html2pdf from "html2pdf.js";

import ModernTemplate
from "./templates/ModernTemplate";

import ClassicTemplate
from "./templates/ClassicTemplate";

function ResumePreview({ resumeData }) {

  function downloadPDF() {

    const element =
      document.getElementById(
        "resume-preview"
      );

    html2pdf().from(element).save();

  }

  return (

    <div
      className="card shadow-lg border-0 p-5"
      id="resume-preview"
    >

      {
        resumeData.selectedTemplate ===
        "modern"

        ?

        <ModernTemplate
          resumeData={resumeData}
        />

        :

        <ClassicTemplate
          resumeData={resumeData}
        />

      }

      <button
        className="btn btn-dark mt-4"
        onClick={downloadPDF}
      >
        Download PDF
      </button>

    </div>

  );

}

export default ResumePreview;