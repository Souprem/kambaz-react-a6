"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import { FormControl, Button, Card, Row, Col } from "react-bootstrap";
import * as client from "../Courses/client";

export default function Dashboard() {
  const [courses, setCourses] = useState<any[]>([]);
  const { currentUser } = useSelector(
    (state: RootState) => state.accountReducer
  );
  const [course, setCourse] = useState<any>({
    _id: "0",
    name: "New Course",
    number: "New Number",
    startDate: "2023-09-10",
    endDate: "2023-12-15",
    description: "New Description",
    department: "Computer Science",
    credits: 3,
  });
  const [showAllCourses, setShowAllCourses] = useState(false);

  const isFaculty = currentUser?.role === "FACULTY";

  const fetchCourses = async () => {
    try {
      if (showAllCourses) {
        const allCourses = await client.findAllCourses();
        setCourses(allCourses);
      } else {
        const enrolledCourses = await client.findCoursesForEnrolledUser(
          "current"
        );
        setCourses(enrolledCourses);
      }
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };

  const addNewCourse = async () => {
    const newCourse = await client.createCourse(course);
    setCourses([...courses, newCourse]);
  };

  const handleDeleteCourse = async (courseId: string) => {
    await client.deleteCourse(courseId);
    setCourses(courses.filter((c) => c._id !== courseId));
  };

  const handleUpdateCourse = async () => {
    await client.updateCourse(course);
    setCourses(courses.map((c) => (c._id === course._id ? course : c)));
  };

  useEffect(() => {
    fetchCourses();
  }, [showAllCourses, currentUser]);

  return (
    <div className="p-4" id="wd-dashboard">
      <h1 id="wd-dashboard-title">Dashboard</h1>
      <hr />

      {isFaculty && (
        <>
          <h5>
            New Course
            <Button
              className="btn btn-primary float-end"
              id="wd-add-new-course-click"
              onClick={addNewCourse}
            >
              Add
            </Button>
            <Button
              className="btn btn-warning float-end me-2"
              onClick={handleUpdateCourse}
              id="wd-update-course-click"
            >
              Update
            </Button>
          </h5>
          <br />
          <FormControl
            value={course.name}
            className="mb-2"
            onChange={(e) => setCourse({ ...course, name: e.target.value })}
          />
          <FormControl
            value={course.number}
            className="mb-2"
            onChange={(e) => setCourse({ ...course, number: e.target.value })}
          />
          <FormControl
            value={course.description}
            as="textarea"
            rows={3}
            onChange={(e) =>
              setCourse({ ...course, description: e.target.value })
            }
          />
          <hr />
        </>
      )}

      <h2 id="wd-dashboard-published">
        Published Courses ({courses.length})
        <Button
          className="btn btn-primary float-end btn-sm"
          onClick={() => setShowAllCourses(!showAllCourses)}
        >
          {showAllCourses ? "Show My Courses" : "Show All Courses"}
        </Button>
      </h2>
      <hr />

      <Row xs={1} md={5} className="g-4" id="wd-dashboard-courses">
        {courses.map((courseItem: any) => (
          <Col key={courseItem._id}>
            <Card className="h-100">
              <Link
                href={`/Courses/${courseItem._id}/Home`}
                className="text-decoration-none"
              >
                <Card.Img
                  variant="top"
                  src="/images/reactjs.jpg"
                  style={{ height: "150px", objectFit: "cover" }}
                />
                <Card.Body>
                  <Card.Title className="text-primary">
                    {courseItem.name}
                  </Card.Title>
                  <Card.Text className="text-muted">
                    {courseItem.number}
                  </Card.Text>
                  <Card.Text
                    className="text-secondary"
                    style={{ fontSize: "0.9rem" }}
                  >
                    {courseItem.description?.substring(0, 50)}...
                  </Card.Text>
                </Card.Body>
              </Link>
              <Card.Footer>
                <Link
                  href={`/Courses/${courseItem._id}/Home`}
                  className="btn btn-primary btn-sm"
                >
                  Go
                </Link>
                {isFaculty && (
                  <>
                    <Button
                      onClick={(event) => {
                        event.preventDefault();
                        setCourse(courseItem);
                      }}
                      className="btn btn-warning btn-sm float-end"
                      id="wd-edit-course-click"
                    >
                      Edit
                    </Button>
                    <Button
                      onClick={(event) => {
                        event.preventDefault();
                        handleDeleteCourse(courseItem._id);
                      }}
                      className="btn btn-danger btn-sm float-end me-2"
                      id="wd-delete-course-click"
                    >
                      Delete
                    </Button>
                  </>
                )}
              </Card.Footer>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
