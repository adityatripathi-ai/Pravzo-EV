import React from 'react'
import Growth from '../components/Growth'
const data = [
  { date: "1 May",  users: 8200  },
  { date: "8 May",  users: 9100  },
  { date: "15 May", users: 8700  },
  { date: "22 May", users: 10800 },
  { date: "31 May", users: 12458 },
];

const UserGrowth = () => {
  return (
    <>
      <Growth data={data} title="User Growth"/>
    </>
  )
}

export default UserGrowth
