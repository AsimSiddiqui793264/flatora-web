import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { api } from "../../services/api.js";
import { showToast } from "../../features/uiSlice.js";
import useAction from "../../hooks/useAction.js";
import { AM, CAT, EL, FUR, GAS, TT, WA } from "../../constants.js";
import { Check, Field, Select, formData } from "../../components/Field.jsx";
import GoogleMap from "../../components/GoogleMap.jsx";

const BLANK = { cat: "family_flat", tt: "family", am: ["bath"], fur: 2, el: 0, water: 0, gas: 0, city: "Karachi", lat: 24.8607, lng: 67.0011, perm: 0, imgs: [] };
const NUMBERS = ["rent", "adv", "fee", "rooms", "bed", "bath", "fur", "el", "water", "gas", "lat", "lng", "perm"];

export default function PropertyForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const run = useAction();
  const user = useSelector((s) => s.auth.user);
  const existing = useSelector((s) => s.market.properties.find((p) => p._id === id));
  const [imgs, setImgs] = useState(null);
  const [video, setVideo] = useState(null);
  const [pin, setPin] = useState(null);
  const p = id ? existing : BLANK;
  if (!p) return <p>Property unavailable.</p>;
  const spot = pin || [p.lat, p.lng];
  const currentVideo = video ?? p.video;

  const upload = async (path, form, done) => {
    try { done(await api.post(path, form)); } catch (err) { dispatch(showToast(err.message)); }
  };
  const onImages = (e) => {
    const form = new FormData();
    [...e.target.files].slice(0, 4).forEach((f) => form.append("files", f));
    upload("/uploads/images", form, setImgs);
  };
  const onVideo = (e) => {
    const form = new FormData();
    form.append("file", e.target.files[0]);
    upload("/uploads/video", form, setVideo);
  };
  const locate = () => navigator.geolocation?.getCurrentPosition((pos) => setPin([pos.coords.latitude, pos.coords.longitude]), () => dispatch(showToast("Location not available")));

  const submit = async (e) => {
    const data = formData(e);
    const am = Object.keys(AM).filter((k) => data[k]);
    Object.keys(AM).forEach((k) => delete data[k]);
    NUMBERS.forEach((k) => (data[k] = +data[k]));
    const body = { ...data, am, imgs: imgs || p.imgs, video: currentVideo };
    const { ok } = await run(() => (id ? api.put(`/properties/${id}`, body) : api.post("/properties", body)), "Property saved");
    if (ok) navigate("/broker/properties");
  };

  if (user.ver !== "Verified") return <div className="c"><h2>Verification needed</h2><p>Your broker account must be verified before you can list properties. Submit your document in Profile.</p></div>;

  return (
    <form className="c" onSubmit={submit}>
      <h2>{id ? "Edit" : "Add"} property</h2>
      <Field name="title" label="Title" value={p.title} required />
      <Select name="cat" label="Category" options={CAT} value={p.cat} />
      <Select name="tt" label="Suitable for" options={TT} value={p.tt} />
      <Field name="desc" label="Description" value={p.desc} required />
      {[["rent", "Monthly rent"], ["adv", "Advance"], ["fee", "Broker commission"], ["rooms", "Rooms"], ["bed", "Bedrooms"], ["bath", "Bathrooms"]].map(([k, label]) => (
        <Field key={k} name={k} label={label} value={p[k]} type="number" min="0" required />
      ))}
      <Select name="fur" label="Furnishing" options={FUR} value={p.fur} />
      <Select name="el" label="Electricity" options={EL} value={p.el} />
      <Select name="water" label="Water" options={WA} value={p.water} />
      <Select name="gas" label="Gas" options={GAS} value={p.gas} />
      {Object.entries(AM).map(([k, label]) => <Check key={k} name={k} label={label} checked={p.am.includes(k)} />)}
      <Field name="extra" label="Other facilities (comma separated)" value={p.extra} />
      <Field name="address" label="Address" value={p.address} required />
      <Field name="area" label="Area" value={p.area} required />
      <Field name="city" label="City" value={p.city} required />
      <input type="hidden" name="lat" value={spot[0]} readOnly />
      <input type="hidden" name="lng" value={spot[1]} readOnly />
      <p className="m">Tap the map or drag the pin to set the exact location.</p>
      <GoogleMap pts={[{ lat: spot[0], lng: spot[1] }]} pick={(lat, lng) => setPin([lat, lng])} />
      <button type="button" className="o" onClick={locate}>Use my location</button>
      <Select name="perm" label="Viewing permission" options={{ 0: "Direct viewing", 1: "Broker approval required" }} value={p.perm} />
      <label>Photos (first is cover, up to 4){imgs && <span> · {imgs.length} uploaded</span>}<input type="file" accept="image/*" multiple onChange={onImages} /></label>
      <label>Walkthrough video (optional, up to 60 MB){currentVideo && <span> · uploaded</span>}<input type="file" accept="video/*" onChange={onVideo} /></label>
      <button>Save property</button>
    </form>
  );
}
