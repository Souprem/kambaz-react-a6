"use client"
import { useParams } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "../../../store";

export default function Home() {
  const { cid } = useParams();
  const { courses } = useSelector((state: RootState) => state.coursesReducer);
  const { modules } = useSelector((state: RootState) => state.modulesReducer);
  
  const course = courses.find((c: any) => c._id === cid);
  const courseModules = modules.filter((m: any) => m.course === cid);

  return (
    <div id="wd-home">
      <h3>Course Home</h3>
      <hr />
      <div className="mb-4">
        <h4>Course Information</h4>
        <p><strong>Course Number:</strong> {course?.number}</p>
        <p><strong>Description:</strong> {course?.description}</p>
        <p><strong>Department:</strong> {course?.department}</p>
        <p><strong>Credits:</strong> {course?.credits}</p>
      </div>
      
      <div className="mb-4">
        <h4>Modules ({courseModules.length})</h4>
        <ul>
          {courseModules.map((module: any) => (
            <li key={module._id}>{module.name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

