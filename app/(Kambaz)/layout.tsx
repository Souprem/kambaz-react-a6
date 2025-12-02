"use client";
import { ReactNode } from "react";
import store from "./store";
import { Provider, useSelector } from "react-redux";
import Link from "next/link";
import "./styles.css";
import Session from "./Account/Session";
import { RootState } from "./store";

function Navigation() {
  const { currentUser } = useSelector(
    (state: RootState) => state.accountReducer
  );
  const isAdmin = currentUser?.role === "ADMIN";

  return (
    <div
      className="d-none d-md-block bg-black vh-100"
      style={{ width: "120px" }}
    >
      <div className="text-center py-3">
        <Link href="/Dashboard" className="text-white text-decoration-none">
          <i className="bi bi-house-door fs-3"></i>
          <div className="small">Dashboard</div>
        </Link>
      </div>
      <div className="text-center py-3">
        <Link
          href="/Account/Profile"
          className="text-white text-decoration-none"
        >
          <i className="bi bi-person fs-3"></i>
          <div className="small">Account</div>
        </Link>
      </div>
      {isAdmin && (
        <div className="text-center py-3">
          <Link
            href="/Account/Users"
            className="text-white text-decoration-none"
          >
            <i className="bi bi-people fs-3"></i>
            <div className="small">Users</div>
          </Link>
        </div>
      )}
      <div className="text-center py-3">
        <Link href="/Labs" className="text-white text-decoration-none">
          <i className="bi bi-journal-code fs-3"></i>
          <div className="small">Labs</div>
        </Link>
      </div>
    </div>
  );
}

export default function KambazLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <Provider store={store}>
      <Session>
        <div className="d-flex" id="wd-kambaz">
          <Navigation />
          <div className="flex-fill ps-3 wd-main-content-offset">{children}</div>
        </div>
      </Session>
    </Provider>
  );
}
