import { NavLink, useRouteError } from "react-router-dom";
import { AnimatedPage } from "../components/UI/AnimatedPage";

export const ErrorPage = () => {
  const error = useRouteError();

  return (
    <AnimatedPage>
      <div
        style={{
          minHeight: "70vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: "2rem",
          textAlign: "center",
          padding: "4rem 2rem",
        }}
      >
        <div
          style={{
            fontSize: "8rem",
            lineHeight: 1,
            fontWeight: 800,
            background: "linear-gradient(135deg, var(--primary-color), #1a8a7a)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          404
        </div>
        <h1 style={{ fontSize: "3.2rem", fontWeight: 700 }}>
          Oops! Page Not Found
        </h1>
        {error && (
          <p
            style={{
              fontSize: "1.8rem",
              color: "var(--text-muted)",
              maxWidth: "500px",
            }}
          >
            {error.statusText || error.message || "The page you're looking for doesn't exist."}
          </p>
        )}
        <NavLink to="/">
          <button
            style={{
              padding: "1.2rem 3.6rem",
              fontSize: "1.6rem",
            }}
          >
            Go Home
          </button>
        </NavLink>
      </div>
    </AnimatedPage>
  );
};