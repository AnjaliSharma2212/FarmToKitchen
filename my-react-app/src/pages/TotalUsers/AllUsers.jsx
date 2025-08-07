import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { useSelector } from "react-redux";
import { db } from "../../services/firebase";

const AllUsers = () => {
  const { role } = useSelector((state) => state.auth);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const snapshot = await getDocs(collection(db, "users"));
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setUsers(data);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };

    if (role === "farmer") {
      fetchUsers();
    }
  }, [role]);

  if (role !== "farmer") {
    return <p className="text-red-500 text-center mt-4">Access Denied</p>;
  }

  if (loading) return <p className="text-center mt-4">Loading users...</p>;

  const consumerCount = users.filter((u) => u.role === "consumer").length;
  const farmerCount = users.filter((u) => u.role === "farmer").length;

  return (
    <div className="max-w-4xl mx-auto mt-6 p-2 bg-white rounded shadow-md">
      <h2 className="text-2xl text-center font-bold mb-4">
        All Authenticated Users
      </h2>
      <div className="mb-4 text-gray-700 flex flex-col sm:flex-row sm:justify-between gap-2">
        <p>👤 Total Users: {users.length}</p>
        <p>👨‍🌾 Farmers: {farmerCount}</p>
        <p>🛒 Consumers: {consumerCount}</p>
      </div>

      {/* Responsive Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border text-sm md:w-20">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="border px-4 py-2">Email</th>
              <th className="border px-4 py-2">Role</th>
              <th className="border px-4 py-2">Joined</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => {
              const date = user.createdAt
                ? new Date(user.createdAt).toLocaleString()
                : "Unknown";
              return (
                <tr key={user.id}>
                  <td className="border px-4 py-2">{user.email}</td>
                  <td className="border px-4 py-2 capitalize">{user.role}</td>
                  <td className="border px-4 py-2">{date}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllUsers;
