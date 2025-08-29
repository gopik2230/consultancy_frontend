export const getRoleName = (roleId) => {
    const roles = {
      1: 'candidate',
      2: 'client',
      3: 'super_admin'
    };
    return roles[roleId] || '';
  };

export const tokenExpired = (status) => {
    localStorage.removeItem('token'); 
    window.location.href = '/login'; 
}