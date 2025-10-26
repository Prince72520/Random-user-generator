const fetchBtn = document.getElementById('fetchBtn');
const userInfo = document.getElementById('userInfo');

fetchBtn.addEventListener('click', () => {
  fetchUser();
});

async function fetchUser() {
  userInfo.innerHTML = 'Loading...';
  try {
    const response = await fetch('https://randomuser.me/api/');
    if (!response.ok) {
      throw new Error('Failed to fetch user');
    }
    const data = await response.json();
    const user = data.results[0];

    userInfo.innerHTML = `
      <img src="${user.picture.large}" alt="User Picture">
      <p><strong>Name:</strong> ${user.name.title} ${user.name.first} ${user.name.last}</p>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Location:</strong> ${user.location.city}, ${user.location.country}</p>
    `;
  } catch (error) {
    userInfo.innerHTML = `<p style="color:red;">${error.message}</p>`;
  }
}
