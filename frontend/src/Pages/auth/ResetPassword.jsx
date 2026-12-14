import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { api } from "../../services/api.js";
import { showToast } from "../../features/uiSlice.js";
import { Field, formData } from "../../components/Field.jsx";

export default function ResetPassword() {
  const { token } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = async (e) => {
    try {
      await api.post("/auth/reset-password", { token, password: formData(e).password });
      dispatch(showToast("Password updated. Please sign in."));
      navigate("/login");
    } catch (err) {
      dispatch(showToast(err.message));
    }
  };

  return (
    <form className="c" style={{ maxWidth: 460, margin: "auto" }} onSubmit={submit}>
      <h2>Choose a new password</h2>
      <Field name="password" label="New password" type="password" required minLength={6} />
      <button>Save password</button>
    </form>
  );
}
