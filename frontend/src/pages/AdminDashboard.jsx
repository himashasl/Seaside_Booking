import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";  // Import Link
import { Bar } from "react-chartjs-2";
import img from '../assets/logo.jpg';
import axios from "axios";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const AdminDashboard = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [totalIncome, setTotalIncome] = useState(0);
    const [totalExpense, setTotalExpense] = useState(0);
    const [balance, setBalance] = useState(0);
    const [recentTransactions, setRecentTransactions] = useState([]);
    const [verifiedTransactions, setVerifiedTransactions] = useState([]);

    const [staffList, setStaffList] = useState([]); // Store staff list
    const navigate = useNavigate();

    const handleLogout = () => {
        navigate("/");
    };

    useEffect(() => {
        const fetchStaffList = async () => {
            try {
                const response = await axios.get("http://localhost:5000/api/staffs/all");
                setStaffList(response.data.data);
            } catch (error) {
                console.error("Error fetching staff list:", error);
            }
        };

        fetchStaffList();
    }, []);

    // Fetching Transaction Data
    useEffect(() => {
        const fetchTransactionData = async () => {
            try {
                const response = await fetch("http://localhost:5000/api/transaction/all");
                const data = await response.json();
                const transactions = data.data;

                let income = 0;
                let expense = 0;

                transactions.forEach((transaction) => {
                    if (transaction.type === "Income") {
                        income += transaction.amount;
                    } else if (transaction.type === "Expense") {
                        expense += transaction.amount;
                    }
                });

                const sorted = transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
                setRecentTransactions(sorted.slice(0, 5));
                setTotalIncome(income);
                setTotalExpense(expense);
                setBalance(income - expense);
            } catch (error) {
                console.error("Error fetching transaction data:", error);
            }
        };

        fetchTransactionData();
    }, []);

    const chartData = {
        labels: ["Income", "Expense"],
        datasets: [
            {
                label: "Income vs Expense",
                data: [totalIncome, totalExpense],
                backgroundColor: ["rgba(75, 192, 192, 0.2)", "rgba(255, 99, 132, 0.2)"],
                borderColor: ["rgb(75, 192, 192)", "rgb(255, 99, 132)"],
                borderWidth: 1,
            },
        ],
    };

    return (
        <div className="min-h-screen bg-gray-100 flex">
            {/* Sidebar */}
            <div className={`fixed inset-y-0 left-0 w-64 bg-gray-900 text-white transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 transition-transform duration-200 ease-in-out z-50`}>
                <div className="p-6">
                    <h2 className="text-2xl font-bold">Seaside Admin</h2>
                </div>
                <nav className="mt-6">
                    <ul className="space-y-2">
                        <li><Link to="/admin-dashboard" className="block px-6 py-2 hover:bg-blue-700 transition">Dashboard</Link></li>
                        <li><Link to="/packages" className="block px-6 py-2 hover:bg-blue-700 transition">Packages</Link></li>
                        <li><Link to="/transactionList" className="block px-6 py-2 hover:bg-blue-700 transition">Transaction</Link></li>
                        <li><Link to="/addstaff" className="block px-6 py-2 hover:bg-blue-700 transition">Staff</Link></li>
                        <li><Link to="/viewfeedback" className="block px-6 py-2 hover:bg-blue-700 transition">View Reviews</Link></li>
                        <li><Link to="/staff-salary" className="block px-6 py-2 hover:bg-blue-700 transition">Staff Salary Breakdown</Link></li>
                    </ul>
                </nav>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col md:ml-64">
                {/* Header */}
                <header className="bg-white shadow-md p-4 flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                        <img src={img} alt="Logo" className="w-16 h-16 rounded-full" />
                        <span className="text-blue-800 font-semibold text-lg">Welcome, Seaside Admin</span>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
                    >
                        Logout
                    </button>
                </header>

                {/* Dashboard Content */}
                <main className="flex-1 p-6 space-y-8">
                    {/* Financial Summary */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-gradient-to-r from-green-400 to-blue-500 p-6 rounded-lg shadow-lg text-white">
                            <h3 className="text-lg font-semibold mb-2">Total Income</h3>
                            <p className="text-2xl font-bold">LKR {totalIncome}.00</p>
                        </div>

                        <div className="bg-gradient-to-r from-red-400 to-pink-500 p-6 rounded-lg shadow-lg text-white">
                            <h3 className="text-lg font-semibold mb-2">Total Expense</h3>
                            <p className="text-2xl font-bold">LKR {totalExpense}.00</p>
                        </div>

                        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-6 rounded-lg shadow-lg text-white">
                            <h3 className="text-lg font-semibold mb-2">Balance</h3>
                            <p className="text-2xl font-bold">LKR {balance}.00</p>
                        </div>
                    </div>

                    {/* Charts */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Income vs Expense Chart */}
                        <div className="bg-gray-800 p-6 rounded-lg shadow-lg text-white">
                            <h3 className="text-xl font-semibold mb-4">Income vs Expense</h3>
                            <Bar data={chartData} />
                        </div>
                    </div>

                    {/* Recent Transactions */}
                    <div className="bg-gray-800 p-6 rounded-lg shadow-lg text-white">
                        <h3 className="text-xl font-semibold mb-4">Recent Transactions</h3>
                        <ul className="space-y-4">
                            {recentTransactions.map((tx, index) => (
                                <li key={index} className="border-b border-gray-600 pb-2">
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <span>{tx.description || tx.type}</span><br />
                                            <span className="text-sm text-gray-400">{new Date(tx.date).toLocaleDateString()}</span>
                                        </div>
                                        <div className="text-right">
                                            <div className={tx.type === 'Income' ? 'text-green-400' : 'text-red-400'}>
                                                {tx.type === 'Income' ? '+' : '-'} LKR {tx.amount}.00
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminDashboard;
