// You are a React Developer at a healthcare startup, MedCare, which provides online medical consultation services to patients. The startup has developed a web application that allows patients to schedule appointments with doctors and receive medical advice remotely. The application has a feature to display the patient's medical history, which is implemented using React.

// The patient's medical history is displayed in a component called MedicalHistoryComponent. This component fetches the patient's medical history data from an API when it mounts. However, there is an issue with the component where it does not update correctly when the patient's medical history changes. The development team has identified that this is due to the incorrect implementation of the React component lifecycle methods.

// Your task is to implement the correct lifecycle methods in the MedicalHistoryComponent so that it updates correctly when the patient's medical history changes.

// Here is a code stub for the MedicalHistoryComponent:

// import React, { useState, useEffect } from 'react';

// function MedicalHistoryComponent({ patientId }) {
//   const [medicalHistory, setMedicalHistory] = useState([]);

//   // Implement lifecycle methods here

//   return (
//     <div>
//       <h2>Medical History</h2>
//       <ul>
//         {medicalHistory.map((record) => (
//           <li key={record.id}>{record.description}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default MedicalHistoryComponent;
// Implement the necessary lifecycle methods in the MedicalHistoryComponent so that it fetches and updates the patient's medical history correctly.

import React,{useState, useEffect} from 'react';

const solution2 = () => {

  return (
    <div>
      <h1>Medical History</h1>
      
    </div>
  );
}

export default solution2;
