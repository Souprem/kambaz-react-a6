"use client"
import Link from "next/link";
import { Container, Card, ListGroup } from "react-bootstrap";

export default function Labs() {
  return (
    <Container className="mt-5">
      <Card>
        <Card.Header as="h1" className="bg-primary text-white">
          Lab Exercises - Web Development
        </Card.Header>
        <Card.Body>
          <div className="mb-4">
            <h3>Student Information</h3>
            <p><strong>Name:</strong> Joel Brook</p>
            <p><strong>Section:</strong> 01</p>
          </div>

          <div className="mb-4">
            <h3>Table of Contents</h3>
            <ListGroup>
              <ListGroup.Item action as={Link} href="/Labs/Lab4">
                <strong>Lab 4:</strong> Maintaining State in React Applications
              </ListGroup.Item>
              <ListGroup.Item action as={Link} href="/Labs/Lab5">
                <strong>Lab 5:</strong> Implementing RESTful Web APIs with Express.js
              </ListGroup.Item>
            </ListGroup>
          </div>

          <div className="mb-4">
            <h3>Application Links</h3>
            <ListGroup>
              <ListGroup.Item action as={Link} href="/Dashboard">
                <i className="bi bi-house-door me-2"></i>
                Kambaz Application
              </ListGroup.Item>
            </ListGroup>
          </div>

          <div className="mb-4">
            <h3>Source Code Repositories</h3>
            <ListGroup>
              <ListGroup.Item 
                action 
                as="a" 
                href="https://github.com/souprem/kambaz-next-js" 
                target="_blank"
                rel="noopener noreferrer"
                id="wd-github"
              >
                <i className="bi bi-github me-2"></i>
                GitHub Repository
              </ListGroup.Item>
            </ListGroup>
          </div>

          <div className="alert alert-info">
            <h4>About This Project</h4>
            <p>
              This is a comprehensive web application built with Next.js, React, Redux, and Bootstrap.
              It demonstrates state management, CRUD operations, and modern web development practices.
            </p>
            <p className="mb-0">
              <strong>Technologies used:</strong> Next.js, React, Redux Toolkit, TypeScript, Bootstrap, React Bootstrap
            </p>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}

