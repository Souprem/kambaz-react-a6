"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { setCurrentUser } from "../reducer";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { FormControl, Button, Container, Card } from "react-bootstrap";
import * as client from "../client";

export default function Signup() {
  const [user, setUser] = useState<any>({});
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const router = useRouter();

  const signup = async () => {
    try {
      const currentUser = await client.signup(user);
      dispatch(setCurrentUser(currentUser));
      router.push("/Dashboard");
    } catch (err: any) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <Container className="mt-5">
      <Card style={{ maxWidth: "400px", margin: "0 auto" }}>
        <Card.Body>
          <h1>Sign up</h1>
          {error && <div className="alert alert-danger">{error}</div>}
          <FormControl
            value={user.username || ""}
            onChange={(e) => setUser({ ...user, username: e.target.value })}
            className="wd-username mb-2"
            placeholder="Username"
          />
          <FormControl
            value={user.password || ""}
            onChange={(e) => setUser({ ...user, password: e.target.value })}
            className="wd-password mb-2"
            placeholder="Password"
            type="password"
          />
          <Button onClick={signup} className="wd-signup-btn btn btn-primary mb-2 w-100">
            Sign up
          </Button>
          <br />
          <Link href="/Account/Signin" className="wd-signin-link">
            Sign in
          </Link>
        </Card.Body>
      </Card>
    </Container>
  );
}

