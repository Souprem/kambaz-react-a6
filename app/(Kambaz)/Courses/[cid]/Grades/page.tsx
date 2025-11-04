"use client"
import { useParams } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "../../../store";
import { Table } from "react-bootstrap";
import * as db from "../../../Database";

export default function Grades() {
  const { cid } = useParams();
  const { assignments } = useSelector((state: RootState) => state.assignmentsReducer);
  const { currentUser } = useSelector((state: RootState) => state.accountReducer);
  
  const courseAssignments = assignments.filter((a: any) => a.course === cid);
  const userGrades = db.grades.filter((g: any) => g.student === currentUser?._id);

  return (
    <div id="wd-grades">
      <h3>Grades</h3>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Assignment</th>
            <th>Points</th>
            <th>Grade</th>
          </tr>
        </thead>
        <tbody>
          {courseAssignments.map((assignment: any) => {
            const grade = userGrades.find((g: any) => g.assignment === assignment._id);
            return (
              <tr key={assignment._id}>
                <td>{assignment.title}</td>
                <td>{assignment.points}</td>
                <td>{grade ? grade.grade : "-"}</td>
              </tr>
            );
          })}
        </tbody>
      </Table>
    </div>
  );
}

