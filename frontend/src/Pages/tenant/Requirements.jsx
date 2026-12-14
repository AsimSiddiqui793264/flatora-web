import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setCriteria } from "../../features/searchSlice.js";
import { AM, CAT, FUR } from "../../constants.js";
import { Check, Field, Select, formData } from "../../components/Field.jsx";

export default function Requirements() {
  const { category } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = (e) => {
    const data = formData(e);
    for (const key of ["el", "water", "gas", ...Object.keys(AM)]) data[key] = data[key] === "on";
    dispatch(setCriteria({ ...data, cat: category }));
    navigate("/search");
  };

  return (
    <form className="c" onSubmit={submit}>
      <h2>{CAT[category] || "Requirements"}</h2>
      <Field name="area" label="Preferred area" />
      <Field name="min" label="Minimum budget (Rs)" type="number" />
      <Field name="max" label="Maximum budget (Rs)" type="number" />
      <Field name="beds" label="Bedrooms / rooms" type="number" />
      <Select name="fur" label="Furnishing" options={{ "": "Any", 0: FUR[0], 1: FUR[1], 2: FUR[2] }} value="" />
      <Check name="el" label="24/7 electricity" />
      <Check name="water" label="24/7 water" />
      <Check name="gas" label="Gas" />
      {Object.entries(AM).map(([key, label]) => <Check key={key} name={key} label={label} />)}
      <br />
      <button>Show matches</button>
    </form>
  );
}
