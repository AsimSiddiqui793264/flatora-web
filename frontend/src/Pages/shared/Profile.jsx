import { useDispatch, useSelector } from "react-redux";
import { logout, saveProfile, submitDocument } from "../../features/authSlice.js";
import { showToast } from "../../features/uiSlice.js";
import { DOC_KINDS } from "../../constants.js";
import { Field, Select, formData } from "../../components/Field.jsx";

export default function Profile() {
  const dispatch = useDispatch();
  const u = useSelector((s) => s.auth.user);
  const broker = u.role === "broker";

  const report = (result, ok) => dispatch(showToast(result.error ? result.error.message : ok));
  const save = async (e) => report(await dispatch(saveProfile(formData(e))), "Changes saved");
  const upload = async (e) => {
    const file = e.target.files[0], docKind = e.target.form.docKind.value;
    if (file) report(await dispatch(submitDocument({ file, docKind })), "Document submitted for review");
  };

  return (
    <form className="c" onSubmit={save}>
      <h2>Profile</h2>
      <p className="m">{u.email} {broker && `· ${u.ver}`}</p>
      <Field name="name" label="Full name" value={u.name} />
      <Field name="phone" label="Phone" value={u.phone} />
      {broker && (
        <>
          <Field name="agency" label="Agency" value={u.agency} />
          <Field name="addr" label="Business address" value={u.addr} />
          <Field name="areas" label="Operating areas" value={u.areas} />
          <Field name="years" label="Years of experience" type="number" value={u.years} />
          <Field name="bio" label="Introduction" value={u.bio} />
          <div className="c">
            <b>Verification: {u.ver}</b>
            {u.verNote && <p>{u.verNote}</p>}
            {u.ver !== "Verified" && (
              <>
                <p className="m">{u.hasDoc ? "Document submitted. You can upload a new one to replace it." : "Upload your ID or licence so we can verify you before you list properties."}</p>
                <Select name="docKind" label="Document type" options={DOC_KINDS} value="CNIC" />
                <input type="file" accept="image/*,application/pdf" onChange={upload} />
              </>
            )}
          </div>
        </>
      )}
      <button>Save changes</button>
      <button type="button" className="o" onClick={() => dispatch(logout())}>Sign out</button>
    </form>
  );
}
