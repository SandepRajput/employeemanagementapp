import AllTask from "../Other/AllTask";
import CreateTask from "../Other/CreateTask";
import { Header } from "../Other/Header";

const AdminDashboard = () => {

  return (
    <>
      <Header />
      <CreateTask/>
      <AllTask/>
    </>
  );
};

export default AdminDashboard;
