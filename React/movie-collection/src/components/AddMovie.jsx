import { useNavigate } from "react-router-dom";
import MovieForm from "./MovieForm.jsx";

export default function AddMovie({ addMovie }) {
  const navigate = useNavigate();
  return (
    <div className="container" style={{ maxWidth: 820 }}>
      <div className="card">
        <div className="card-body">
          <h2 className="app-title">Add New Movie</h2>
          <MovieForm
            submitLabel="Add Movie"
            onSubmit={(data) => {
              addMovie({ id: Date.now(), ...data }); // unique id via Date.now()
              navigate("/");
            }}
            onBack={() => navigate("/")}
          />
        </div>
      </div>
    </div>
  );
}
