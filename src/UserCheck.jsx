import React from 'react'

function UserCheck({ user }) {
  return (
    <div>
      {user.isLoggedIn ? (
        <h2>Welcome back!</h2>
      ) : (
        <h2>Please login</h2>
      )}
    </div>
  );
}

export default UserCheck;
