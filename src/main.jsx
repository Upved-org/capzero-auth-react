import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { customer } from "./customer.js";
function Account() {
  const [state, setState] = useState({ loading: true });
  const load = () =>
    customer()
      .then((subject) => setState({ subject }))
      .catch((error) => setState({ error: error.message }));
  useEffect(() => {
    void load();
  }, []);
  return (
    <main>
      <h1>Customer account</h1>
      {state.loading ? (
        <p>Checking session…</p>
      ) : state.error ? (
        <p role="alert">{state.error}</p>
      ) : state.subject ? (
        <>
          <p>
            Signed in as <code>{state.subject}</code>
          </p>
          <button onClick={load}>Call the protected API</button>
          <form action="/refresh" method="post">
            <button>Refresh session</button>
          </form>
          <form action="/logout" method="post">
            <button>Sign out</button>
          </form>
        </>
      ) : (
        <form action="/login" method="post">
          <button>Sign in</button>
        </form>
      )}
    </main>
  );
}
createRoot(document.querySelector("#app")).render(<Account />);
