import React from "react";
import { useNavigate } from "react-router-dom";
import { useCustomers } from "../hooks/useCustomers";
import CustomerRow from "../components/CustomerRow";
import { SkeletonCard, ErrorMessage, EmptyState } from "../components/states";

const Customers = () => {
  const navigate = useNavigate();
  const { data: customers, isLoading, error, refetch } = useCustomers();

  if (isLoading) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 tracking-tight">
          Customer Management
        </h1>
        <SkeletonCard count={5} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8">
        <ErrorMessage
          message="We couldn't load customer records right now. Please try again in a moment."
          onRetry={refetch}
        />
      </div>
    );
  }

  if (!customers || customers.length === 0) {
    return (
      <div className="p-8">
        <EmptyState
          title="No customers found"
          message="Customer profiles appear here after users place an order."
          actionLabel="Go to orders"
          onAction={() => navigate("/orders")}
        />
      </div>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6 tracking-tight">
        Customer Management
      </h1>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-100">
          <thead className="bg-gray-50 capitalize">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                Customer
              </th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                Order History
              </th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                Total Value
              </th>
              <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">
                Details
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {customers.map((customer) => (
              <CustomerRow key={customer.id} customer={customer} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Customers;
