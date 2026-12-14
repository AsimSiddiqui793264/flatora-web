import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { api } from "../../services/api.js";
import { showToast } from "../../features/uiSlice.js";
import { Field, formData } from "../../components/Field.jsx";

export default function ForgotPassword() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = async (e) => {
    try {
      const message = await api.post("/auth/forgot-password", formData(e)).then(() => "If that email is registered, a reset link has been sent");
      dispatch(showToast(message));
      navigate("/login");
    } catch (err) {
      dispatch(showToast(err.message));
    }
  };

  return (
    <form className="c" style={{ maxWidth: 460, margin: "auto" }} onSubmit={submit}>
      <h2>Reset your password</h2>
      <Field name="email" label="Email" type="email" required />
      <button>Send reset link</button>
      <Link className="b o" to="/login">Back to sign in</Link>
    </form>
  );
}
