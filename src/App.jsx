import ProfileForm from "./components/ProfileForm";
import "./index.css";

export default function App() {
  return (
    <div className="page-wrapper">
      <main className="page-content">
        <ProfileForm />
      </main>
      <footer className="page-footer">
        <p>React Hook Form + TanStack Query + JSON Server</p>
      </footer>
    </div>
  );
}
