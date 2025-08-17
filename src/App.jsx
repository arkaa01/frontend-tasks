import Navbar from "./components/Navbar";
import SignUp from "./components/SignUp";
import UserCard from "./components/UserCard";

function App() {
  return (
    <div>
      <Navbar />
      <div style={{ padding: "20px", textAlign: "center" }}>
        <SignUp />
        <hr style={{ margin: "40px 0" }} />
        <UserCard name="Arka Ghosh" email="arka@example.com" />
      </div>
    </div>
  );
}

export default App;
