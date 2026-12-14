export const Field = ({ name, label, value = "", type = "text", ...rest }) => (
  <label>
    {label}
    <input name={name} type={type} defaultValue={value} {...rest} />
  </label>
);

export const Select = ({ name, label, options, value }) => (
  <label>
    {label}
    <select name={name} defaultValue={value}>
      {Object.entries(options).map(([k, v]) => (
        <option key={k} value={k}>{v}</option>
      ))}
    </select>
  </label>
);

export const Check = ({ name, label, checked }) => (
  <label className="ck">
    <input type="checkbox" name={name} defaultChecked={checked} />
    {label}
  </label>
);

export const formData = (e) => {
  e.preventDefault();
  return Object.fromEntries(new FormData(e.target));
};
