import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import PropertyCard from "../../components/PropertyCard.jsx";

export default function BrokerPublicProfile() {
  const { id } = useParams();
  const properties = useSelector((s) => s.market.properties);
  const broker = properties.find((p) => p.broker?._id === id)?.broker;
  if (!broker) return <p>Broker not found.</p>;

  return (
    <>
      <div className="c">
        <h2>{broker.name}</h2>
        <p>{broker.agency} · {broker.ver}<br />{broker.addr}<br />Areas: {broker.areas}<br />Experience: {broker.years} years</p>
        <p>{broker.bio}</p>
        <a className="b" href={`tel:${broker.phone}`}>Call</a>
      </div>
      <div className="g">{properties.filter((p) => p.broker?._id === id && p.active).map((p) => <PropertyCard key={p._id} property={p} />)}</div>
    </>
  );
}
