"use client";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setCurrentUser } from "../reducer";
import { RootState } from "../../store";
import { Button, FormControl, Container, Card } from "react-bootstrap";
import * as client from "../client";

export default function Profile() {
  const [profile, setProfile] = useState<any>({});
  const dispatch = useDispatch();
  const router = useRouter();
  const { currentUser } = useSelector(
    (state: RootState) => state.accountReducer
  );

  const fetchProfile = () => {
    if (!currentUser) {
      router.push("/Account/Signin");
      return;
    }
    setProfile(currentUser);
  };

  const updateProfile = async () => {
    const updatedProfile = await client.updateUser(profile);
    dispatch(setCurrentUser(updatedProfile));
  };

  const signout = async () => {
    await client.signout();
    dispatch(setCurrentUser(null));
    router.push("/Account/Signin");
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  return (
    <Container className="mt-5">
      <Card style={{ maxWidth: "500px", margin: "0 auto" }}>
        <Card.Body>
          <h3>Profile</h3>
          {profile && (
            <div>
              <FormControl
                id="wd-username"
                className="mb-2"
                defaultValue={profile.username}
                placeholder="Username"
                onChange={(e) =>
                  setProfile({ ...profile, username: e.target.value })
                }
              />
              <FormControl
                id="wd-password"
                className="mb-2"
                defaultValue={profile.password}
                placeholder="Password"
                type="password"
                onChange={(e) =>
                  setProfile({ ...profile, password: e.target.value })
                }
              />
              <FormControl
                id="wd-firstname"
                className="mb-2"
                defaultValue={profile.firstName}
                placeholder="First Name"
                onChange={(e) =>
                  setProfile({ ...profile, firstName: e.target.value })
                }
              />
              <FormControl
                id="wd-lastname"
                className="mb-2"
                defaultValue={profile.lastName}
                placeholder="Last Name"
                onChange={(e) =>
                  setProfile({ ...profile, lastName: e.target.value })
                }
              />
              <FormControl
                id="wd-dob"
                className="mb-2"
                type="date"
                defaultValue={profile.dob}
                onChange={(e) =>
                  setProfile({ ...profile, dob: e.target.value })
                }
              />
              <FormControl
                id="wd-email"
                className="mb-2"
                defaultValue={profile.email}
                placeholder="Email"
                onChange={(e) =>
                  setProfile({ ...profile, email: e.target.value })
                }
              />
              <select
                className="form-control mb-2"
                id="wd-role"
                defaultValue={profile.role}
                onChange={(e) =>
                  setProfile({ ...profile, role: e.target.value })
                }
              >
                <option value="USER">User</option>
                <option value="ADMIN">Admin</option>
                <option value="FACULTY">Faculty</option>
                <option value="STUDENT">Student</option>
              </select>
              <Button
                onClick={updateProfile}
                className="btn btn-primary w-100 mb-2"
              >
                Update
              </Button>
              <Button
                onClick={signout}
                className="w-100 mb-2 btn btn-danger"
                id="wd-signout-btn"
              >
                Sign out
              </Button>
            </div>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
}
