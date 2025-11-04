"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { setCurrentUser } from "../reducer";
import { useDispatch } from "react-redux";
import { useState } from "react";
import * as db from "../../Database";
import { FormControl, Button, Container, Card } from "react-bootstrap";

export default function Signin() {
  const [credentials, setCredentials] = useState<any>({});
  const dispatch = useDispatch();
  const router = useRouter();
  
  const signin = () => {
    const user = db.users.find(
      (u: any) =>
        u.username === credentials.username &&
        u.password === credentials.password
    );
    if (user) {
      dispatch(setCurrentUser(user));
      router.push("/Dashboard");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <Container className="mt-5">
      <Card style={{maxWidth: "400px", margin: "0 auto"}}>
        <Card.Body>
          <h1>Sign In</h1>
          <FormControl 
            id="wd-username"
            placeholder="Username"
            className="mb-3"
            onChange={(e) =>
              setCredentials({ ...credentials, username: e.target.value })
            }
          />
          <FormControl
            id="wd-password"
            placeholder="Password"
            type="password"
            className="mb-3"
            onChange={(e) =>
              setCredentials({ ...credentials, password: e.target.value })
            }
          />
          <Button
            onClick={signin}
            id="wd-signin-btn"
            className="w-100 mb-2"
          >
            Sign in
          </Button>
          <Link href="/Account/Signup" className="btn btn-secondary w-100" id="wd-signup-link">
            Sign up
          </Link>
        </Card.Body>
      </Card>
      <div className="mt-3 text-center">
        <p>Test Users:</p>
        <ul className="list-unstyled">
          <li>alice / alice123 (Student)</li>
          <li>bob / bob123 (Faculty)</li>
          <li>admin / admin123 (Admin)</li>
        </ul>
      </div>
    </Container>
  );
}

