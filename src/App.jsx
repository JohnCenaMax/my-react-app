import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="container">
      <Header 
        title="My React App 🚀" 
        subtitle="Styled & Structured Project"
      />

      <Main />

      <Footer />
    </div>
  );
}

export default App;