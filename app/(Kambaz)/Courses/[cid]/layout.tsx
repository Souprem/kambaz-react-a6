"use client";
import { ReactNode, useState } from "react";
import { useSelector } from "react-redux";
import { useParams } from "next/navigation";
import { RootState } from "../../store";
import Link from "next/link";
import { FaAlignJustify } from "react-icons/fa";

export default function CoursesLayout({ children }: { children: ReactNode }) {
  const { cid } = useParams();
  const { courses } = useSelector((state: RootState) => state.coursesReducer);
  const course = courses.find((course: any) => course._id === cid);
  const [showNav, setShowNav] = useState(true);

  return (
    <div id="wd-courses">
      <h2>
        <FaAlignJustify className="me-4 fs-4 mb-1" onClick={() => setShowNav(!showNav)} style={{cursor: "pointer"}} />
        {course?.name}
      </h2>
      <hr />
      <div className="d-flex">
        {showNav && (
          <div className="wd-course-nav me-4">
            <ul className="list-group rounded-0">
              <Link href={`/Courses/${cid}/Home`} className="list-group-item border border-0">Home</Link>
              <Link href={`/Courses/${cid}/Modules`} className="list-group-item border border-0">Modules</Link>
              <Link href={`/Courses/${cid}/Assignments`} className="list-group-item border border-0">Assignments</Link>
              <Link href={`/Courses/${cid}/Grades`} className="list-group-item border border-0">Grades</Link>
              <Link href={`/Courses/${cid}/People`} className="list-group-item border border-0">People</Link>
            </ul>
          </div>
        )}
        <div className="flex-fill">{children}</div>
      </div>
    </div>
  );
}

