"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { setCurrentUser } from "../reducer";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { FormControl, Button, Container, Card } from "react-bootstrap";
import * as client from "../client";

export default function Signin() {
  const [credentials, setCredentials] = useState<any>({});
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const router = useRouter();

  const signin = async () => {
    try {
      const user = await client.signin(credentials);
      if (!user) return;
      dispatch(setCurrentUser(user));
      router.push("/Dashboard");
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || "Invalid credentials";
      setError(errorMessage);
    }
  };

  return (
    <Container className="mt-5">
      <Card style={{ maxWidth: "400px", margin: "0 auto" }}>
        <Card.Body>
          <h1>Sign In</h1>
          {error && <div className="alert alert-danger">{error}</div>}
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
          <Button onClick={signin} id="wd-signin-btn" className="w-100 mb-2">
            Sign in
          </Button>
          <Link
            href="/Account/Signup"
            className="btn btn-secondary w-100"
            id="wd-signup-link"
          >
            Sign up
          </Link>
        </Card.Body>
      </Card>
      <div className="mt-3 text-center">
        <p>Debug Info:</p>
        <pre className="text-danger">
          API: {process.env.NEXT_PUBLIC_HTTP_SERVER || "Undefined"}
        </pre>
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
