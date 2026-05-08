function Header({ title, subtitle }) {
  return (
    <header style={{
      background: "#222",
      color: "white",
      padding: "20px",
      textAlign: "center"
    }}>
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </header>
  );
}

export default Header;