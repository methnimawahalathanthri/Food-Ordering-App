import { useState, useEffect } from 'react';

const Orders = () => {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    // Mock previous orders
    setOrders([
      {
        id: 1001,
        date: "2026-05-14",
        total: 769,
        status: "DELIVERED",
        items: ["Margherita Pizza", "Butter Chicken"]
      },
      {
        id: 1002,
        date: "2026-05-15",
        total: 249,
        status: "PENDING",
        items: ["Veg Biryani"]
      }
    ]);
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">My Orders</h1>

      {orders.length === 0 ? (
        <p className="text-center text-xl py-12">No orders yet</p>
      ) : (
        <div className="space-y-6">
          {orders.map(order => (
            <div key={order.id} className="bg-white rounded-2xl shadow p-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-gray-500">Order #{order.id}</p>
                  <p className="font-medium">{order.date}</p>
                </div>
                <span className={`px-4 py-1 rounded-full text-sm font-medium
                  ${order.status === 'DELIVERED' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                  {order.status}
                </span>
              </div>

              <p className="mt-4 text-gray-600">
                {order.items.join(", ")}
              </p>

              <div className="mt-4 flex justify-between items-center">
                <span className="text-2xl font-bold">₹{order.total}</span>
                <button className="text-red-600 hover:underline">View Details</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;