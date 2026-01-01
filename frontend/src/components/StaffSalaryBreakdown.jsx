import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const StaffSalaryBreakdown = () => {
  const [staffList, setStaffList] = useState([]);
  const navigate = useNavigate();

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

  // Function to calculate staff salary with default allowances and loan values
  const calculateSalary = (basicSalary, allowances = 3000, loan = 2000) => {
    allowances = allowances || 3000; // Default to 3000 if allowances is falsy
    loan = loan || 2000; // Default to 2000 if loan is falsy

    const epf = basicSalary * 0.12; // 12% EPF
    const etf = basicSalary * 0.03; // 3% ETF
    const salaryAfterDeductions = basicSalary + allowances - loan - epf - etf;

    // Hourly Rate Calculation
    const hourlyRate = basicSalary / (8 * 28); // 8 hours/day, 28 days in a month
    // OT Calculation (Regular)
    const otRate = hourlyRate * 3 * 1.59; // Regular OT rate
    // OT Calculation (Special Holidays)
    const otSpecialRate = hourlyRate * 2 * 1.59; // Special Holiday OT rate

    return {
      basicSalary,
      allowances,
      epf,
      etf,
      loan,
      totalSalary: salaryAfterDeductions,
      hourlyRate,
      otRate,
      otSpecialRate,
    };
  };

  const renderSalaryBreakdown = () => {
    return staffList.map((staff) => {
      const salaryDetails = calculateSalary(staff.salary, staff.allowances || 0, staff.loan || 0);
      return (
        <div key={staff._id} className="bg-gradient-to-r from-green-600 to-blue-400 p-6 rounded-lg shadow-lg text-white mb-6">
          <h3 className="text-xl font-semibold mb-4">{staff.firstname} {staff.lastname}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="flex flex-col">
              <p>Basic Salary: <span className="font-semibold">LKR {salaryDetails.basicSalary ? salaryDetails.basicSalary.toFixed(2) : '0.00'}.00</span></p>
              <p>Allowances: <span className="font-semibold">LKR {salaryDetails.allowances ? salaryDetails.allowances.toFixed(2) : '0.00'}.00</span></p>
              <p>Loan Deduction: <span className="font-semibold">LKR {salaryDetails.loan ? salaryDetails.loan.toFixed(2) : '0.00'}.00</span></p>
            </div>
            <div className="flex flex-col">
              <p>EPF (12%): <span className="font-semibold">LKR {salaryDetails.epf ? salaryDetails.epf.toFixed(2) : '0.00'}.00</span></p>
              <p>ETF (3%): <span className="font-semibold">LKR {salaryDetails.etf ? salaryDetails.etf.toFixed(2) : '0.00'}.00</span></p>
              <p>Hourly Rate: <span className="font-semibold">LKR {salaryDetails.hourlyRate ? salaryDetails.hourlyRate.toFixed(2) : '0.00'} LKR</span></p>
            </div>
            <div className="flex flex-col">
              <p className="font-bold">Total Salary: <span className="font-semibold">LKR {salaryDetails.totalSalary ? salaryDetails.totalSalary.toFixed(2) : '0.00'}.00</span></p>
            </div>
          </div>
        </div>
      );
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-700 to-gray-900 p-8">
      <div className="max-w-4xl mx-auto bg-gray-800 p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-6 text-center text-white">Staff Salary Breakdown</h2>
        {renderSalaryBreakdown()}
        <button
          onClick={() => navigate("/admin-dashboard")}
          className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition w-full"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default StaffSalaryBreakdown;
