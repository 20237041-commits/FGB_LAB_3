type StudentProps = {
  name: string;
  course: string;
  year: number;
  contactnumber: string;
};

const Student = ({ name, course, year,contactnumber }: StudentProps) => {
  return (
    <div style={{ border: "1px solid red", padding: "5px", margin: "5px " }}>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Course:</strong> {course}</p>
      
      <p><strong>Year:</strong> {year}</p>
      <p><strong>Contact No.</strong> {contactnumber}</p>
    </div>
  );
};

export default Student;
