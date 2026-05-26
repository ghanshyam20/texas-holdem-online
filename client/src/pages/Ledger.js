import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Ledger = () => {
  const [ledger, setLedger] = useState([]);

  useEffect(() => {
    fetchLedger();
  }, []);

  const fetchLedger = async () => {
    try {
    const {data}=await axios.get('http://localhost:7777/api/ledger');

      setLedger(data.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ padding: '40px',
      minHeight: '100vh',
      background:"#f5f5f5",
     }}>
      <h1>Player Ledger</h1>

      <table
        
        cellPadding="12"
        style={{ width: '100%',
           marginTop: '20px',
           background: 'white',
          borderCollapse: 'collapse',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
         }}
      >
        <thead>
          <tr>
            <th>Type</th>
            <th>Amount</th>
            <th>Balance</th>
            <th>Timestamp</th>
          </tr>
        </thead>

        <tbody>
          {ledger.map((item) => (
            <tr key={item.id}>
              <td>{item.type}</td>
              <td>{item.amount}</td>
              <td>{item.balance}</td>
              <td>{item.timestamp}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Ledger;