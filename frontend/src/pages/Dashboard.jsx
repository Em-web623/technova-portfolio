import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const [contacts, setContacts] = useState([]);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/admin/login");
  };

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/admin/login");
      return;
    }

    const fetchContacts = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/contact",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        console.log(data);

        if (response.ok) {
          setContacts(data.contacts);
        } else {
          console.log(data.message);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchContacts();
  }, [navigate]);
  const deleteMessage = async (id) => {
  const token = localStorage.getItem("token");

  try {
    await fetch(`http://localhost:5000/api/contact/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setContacts(
      contacts.filter((contact) => contact._id !== id)
    );
  } catch (error) {
    console.log(error);
  }
};

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Admin Dashboard</h1>

      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>

      {contacts.length === 0 ? (
        <p>No messages found.</p>
      ) : (
        contacts.map((contact) => (
          <div className="contact-card" key={contact._id}>
            <h3>{contact.name}</h3>

            <p>{contact.email}</p>

            <p>{contact.message}</p>
            <button
            className="delete-btn"
            onClick={() => deleteMessage(contact._id)}
>
             Delete
</button>
          </div>
        ))
      )}
    </div>
  );
}

export default Dashboard;