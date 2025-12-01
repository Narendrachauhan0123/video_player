import React from "react";

type SubjectWeight = [string, string];

interface WeightageTableProps {
  data: SubjectWeight[];
}

const WeightageTable: React.FC<WeightageTableProps> = ({ data }) => {
  return (
    <div className="weight-table self-stretch">
      <table className="w-full overflow-hidden  text-sm border rounded-2xl border-gray-200">
        <thead className="bg-white">
          <tr className="border-none ">
            <th className="p-2 pl-0 text-left font-20 font-bold pb-5 ">
              Subject
            </th>
            <th className="p-2 text-right font-20 font-bold pb-5">Weightage</th>
          </tr>
        </thead>
        <tbody>
          {data.map(([subject, weight], i) => (
            <tr key={i}>
              <td className="p-1 font-16 text-left">{subject}</td>
              <td className="p-1 font-16 text-right">{weight}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default WeightageTable;
