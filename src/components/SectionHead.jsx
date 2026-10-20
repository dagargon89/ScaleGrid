export default function SectionHead({ idx, title, sub }) {
  return (
    <div className="sechead reveal">
      <span className="idx">[ {idx} ]</span>
      <h2>{title}</h2>
      <span className="sub">{sub}</span>
    </div>
  );
}
