"use client";
import { ReactNode } from "react";
import store from "./store";
import { Provider } from "react-redux";
import Link from "next/link";
import "./styles.css";

export default function KambazLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <Provider store={store}>
      <div className="d-flex" id="wd-kambaz">
        <div className="d-none d-md-block bg-black vh-100" style={{ width: "120px" }}>
          <div className="text-center py-3">
            <Link href="/Dashboard" className="text-white text-decoration-none">
              <i className="bi bi-house-door fs-3"></i>
              <div className="small">Dashboard</div>
            </Link>
          </div>
          <div className="text-center py-3">
            <Link href="/Account/Signin" className="text-white text-decoration-none">
              <i className="bi bi-person fs-3"></i>
              <div className="small">Account</div>
            </Link>
          </div>
          <div className="text-center py-3">
            <Link href="/Labs" className="text-white text-decoration-none">
              <i className="bi bi-journal-code fs-3"></i>
              <div className="small">Labs</div>
            </Link>
          </div>
        </div>
        <div className="flex-fill ps-3 wd-main-content-offset">{children}</div>
      </div>
    </Provider>
  );
}

