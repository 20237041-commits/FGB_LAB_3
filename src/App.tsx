import { useState } from "react";
import Header from "./Header";
import Student from "./Student";
import Button from "./Button";
import Footer from "./Footer";


function App() {
  const [studentCount, setStudentCount] = useState<number>(3);
  

  return (
    <>
      <Header />

 
        <h2>Total Students: {studentCount}</h2>

        <Student name="Kevin Amistad" course="BSIT" year={1} contactnumber="09791311648"/>
        <Student name="Fernando Bumatay" course="BSCS" year={1} contactnumber="09928374110"/>
        <Student name="Jose Rizal" course="BSIT" year={1} contactnumber="09613800293"/>
        <Student name="Pakiliw Jherwin" course="BSIT" year={2} contactnumber="09238322700"/>

        <Button
          label="Add Student"
          onClick={() => setStudentCount(studentCount + 1)}
        />

        <Button
          label="Remove Student"
          onClick={() =>
            studentCount > 0 && setStudentCount(studentCount - 1)
          }
        />
    

      <Footer />
    </>
  );
}

export default App;
