type Props = { kicker: string; title: string; sub?: string };

/** Heading block used at the top of inner pages. */
export default function PageTitle({ kicker, title, sub }: Props) {
  return (
    <div className="pagehead">
      <div className="kicker">{kicker}</div>
      <h1>{title}</h1>
      {sub && <p>{sub}</p>}
    </div>
  );
}
