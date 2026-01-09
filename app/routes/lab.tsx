import { Link } from "react-router";

export default function Lab() {
  return (
    <main className="p-8 max-w-2xl">
      <h1 className="text-3xl font-semibold">Lab</h1>

      <ul className="mt-8 space-y-3">
        <li>
          <Link className="underline" to="/lab/hello-ui">
            Hello UI
          </Link>
        </li>
      </ul>
    </main>
  );
}
